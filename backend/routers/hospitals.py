import os
from fastapi import APIRouter, HTTPException, Query
from dotenv import load_dotenv
import googlemaps

load_dotenv()

router = APIRouter(
    prefix="/api/hospitals",
    tags=["Hospitals"]
)

gmaps_api_key = os.getenv("GOOGLE_API_KEY")
try:
    gmaps = googlemaps.Client(key=gmaps_api_key) if gmaps_api_key else None
except Exception as e:
    gmaps = None
    print(f"Failed to initialize googlemaps client: {e}")

@router.get("/nearby")
def get_nearby_hospitals(
    category: str = Query(..., description="Condition category"),
    location: str = Query(..., description="Location string or 'lat,lng' format")
):
    if not gmaps:
        raise HTTPException(status_code=500, detail="Google Maps API is not configured.")
        
    try:
        # Determine if location is coordinates or text
        # Simple heuristic: if it contains a comma and numbers
        if "," in location and location.replace(",", "").replace(".", "").replace("-", "").isdigit():
            # Use Places Nearby Search
            places_result = gmaps.places_nearby(
                location=location,
                radius=5000,
                type="hospital",
                keyword=category
            )
        else:
            # Use Text Search
            query = f"{category} hospitals in {location}"
            places_result = gmaps.places(query=query)

        hospitals = places_result.get("results", [])[:5] # limit to top 5
        
        # Format the response similar to what gemini grounding would return
        # so frontend minimal changes are needed.
        chunks = []
        markdown_text = f"**Top recommended facilities for {category} near {location}:**\n\n"
        
        for idx, h in enumerate(hospitals):
            name = h.get("name", "Unknown Hospital")
            address = h.get("formatted_address", h.get("vicinity", "No address"))
            rating = h.get("rating", "N/A")
            place_id = h.get("place_id", "")
            
            maps_url = f"https://www.google.com/maps/place/?q=place_id:{place_id}" if place_id else "#"
            
            markdown_text += f"{idx+1}. **{name}**\n   - Address: {address}\n   - Rating: {rating} ⭐\n\n"
            
            chunks.append({
                "maps": {
                    "title": name,
                    "uri": maps_url
                }
            })
            
        if not hospitals:
            markdown_text = "No hospitals found matching your criteria in this area."
            
        return {
            "text": markdown_text,
            "chunks": chunks
        }
        
    except Exception as e:
        print(f"Error fetching from Google Maps: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve nearby hospitals.")

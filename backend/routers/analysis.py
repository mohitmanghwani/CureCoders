import json
from fastapi import APIRouter, HTTPException
from langchain_ollama import ChatOllama
from langchain_core.prompts import PromptTemplate
import schemas

router = APIRouter(
    prefix="/api/analysis",
    tags=["Analysis"]
)

llm = ChatOllama(model="gemma3:1b", temperature=0.2)

@router.post("/analyze-symptoms", response_model=schemas.RiskOutputWrapper)
def analyze_symptoms(request: schemas.SymptomInputWrapper):
    data = request.input
    
    # Construct a string representation of symptoms
    symptoms_str = ", ".join([f"{s.symptom} ({s.duration})" for s in data.symptoms])
    
    prompt = PromptTemplate.from_template("""
You are a highly capable AI medical assistant. Analyze the following patient data.
Your response MUST be exclusively a valid JSON object matching the exact structure requested, with no markdown formatting, no preambles, and no trailing text.

Patient Info:
Name: {name}
Age: {age}
Gender: {gender}
Symptoms: {symptoms}
Medical History: {medical_history}
Location: {location}
Height: {height} cm
Weight: {weight} kg
Medications: {medications}

Generate a structured risk analysis report matching exactly this JSON schema:
{{
  "output": {{
    "name": "string",
    "age": "integer",
    "gender": "string",
    "symptoms_summary": "string",
    "risk_assessment": {{
      "potential_condition": "string",
      "risk_percentage": "string with %",
      "risk_level": "string (low, medium, high, emergency)"
    }},
    "weekly_routine_to_follow": {{
      "diet_recommendations": ["string"],
      "sleep_recommendation": "string",
      "exercise": "string"
    }},
    "precautions_and_avoid": ["string"],
    "suggested_tests": ["string"],
    "myths_and_misconceptions": ["string"],
    "transmission_details": {{
      "is_transmitted": true/false,
      "transmission_mediums": ["string"]
    }}
  }}
}}
""")

    formatted_prompt = prompt.format(
        name=data.name,
        age=data.age,
        gender=data.gender,
        symptoms=symptoms_str,
        medical_history=", ".join(data.medical_history) if data.medical_history else "None",
        location=data.location,
        height=data.height_cm,
        weight=data.weight_kg,
        medications=", ".join(data.current_medication_prescription) if data.current_medication_prescription else "None"
    )

    try:
        response = llm.invoke(formatted_prompt)
        
        # Clean the response text (remove markdown json blocks if returned by the model)
        clean_text = response.content.replace('```json', '').replace('```', '').strip()
        
        parsed_json = json.loads(clean_text)
        return parsed_json
    except Exception as e:
        print(f"Error communicating with Ollama: {e}")
        # Return a fallback or raise HTTP error
        raise HTTPException(status_code=500, detail="Failed to generate risk analysis.")

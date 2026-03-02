import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, ExternalLink, Navigation, Search, Building2, Landmark } from "lucide-react";
import { getNearbyHospitals } from "../services/geminiService";
import ReactMarkdown from "react-markdown";

interface HospitalFinderProps {
  category: string;
}

export const HospitalFinder: React.FC<HospitalFinderProps> = ({ category }) => {
  const [location, setLocation] = useState<string>("");
  const [hospitals, setHospitals] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (manualLocation?: string) => {
    setLoading(true);
    setError("");
    try {
      let loc: any = manualLocation || location;
      if (!loc) {
        // Try to get browser location
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      }
      const result = await getNearbyHospitals(category, loc);
      setHospitals(result);
    } catch (err) {
      setError("Failed to fetch hospitals. Please try entering your city manually.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="bg-white rounded-[2.5rem] p-8 border border-black/5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <Navigation className="w-6 h-6 text-emerald-500" />
              Nearby Medical Facilities
            </h2>
            <p className="text-slate-500 text-sm mt-1">Finding specialized care for {category}</p>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1 md:w-64">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Enter city or area..."
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm"
                value={location}
                onChange={e => setLocation(e.target.value)}
                onKeyPress={e => e.key === "Enter" && handleSearch(location)}
              />
            </div>
            <button
              onClick={() => handleSearch(location)}
              disabled={loading}
              className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Search className="w-4 h-4" />}
              Search
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm flex items-center gap-3">
          <MapPin className="w-5 h-5" />
          {error}
        </div>
      )}

      {/* Results */}
      {hospitals && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 px-2">
              <Building2 className="w-5 h-5 text-blue-500" />
              Recommended Facilities
            </h3>
            <div className="bg-white rounded-[2.5rem] p-8 border border-black/5 shadow-sm markdown-body prose prose-slate max-w-none">
              <ReactMarkdown>{hospitals.text}</ReactMarkdown>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 px-2">
              <Landmark className="w-5 h-5 text-emerald-500" />
              Quick Links
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {hospitals.chunks?.map((chunk: any, i: number) => (
                chunk.maps && (
                  <motion.a
                    key={i}
                    href={chunk.maps.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-5 bg-white rounded-2xl border border-black/5 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{chunk.maps.title || "Hospital Location"}</h4>
                        <p className="text-xs text-slate-500">View on Google Maps</p>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </motion.a>
                )
              ))}
              {!hospitals.chunks?.some((c: any) => c.maps) && (
                <div className="p-8 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <p className="text-sm text-slate-400">Map links will appear here based on search results.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {!hospitals && !loading && !error && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">No results yet</h3>
          <p className="text-slate-500">Search by city or enable location to find nearby hospitals.</p>
        </div>
      )}
    </div>
  );
};

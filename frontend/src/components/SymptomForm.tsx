import React, { useState } from "react";
import { motion } from "motion/react";
import { User, Calendar, Users, Activity, Clock, FileText, Upload, X, ChevronRight, MapPin, Ruler, Weight, Pill } from "lucide-react";
import { SymptomData } from "../services/geminiService";

interface SymptomFormProps {
  onSubmit: (data: SymptomData) => void;
  loading: boolean;
}

export const SymptomForm: React.FC<SymptomFormProps> = ({ onSubmit, loading }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState("Male");
  const [location, setLocation] = useState("");
  const [heightCm, setHeightCm] = useState<number | "">("");
  const [weightKg, setWeightKg] = useState<number | "">("");
  const [medicalHistory, setMedicalHistory] = useState("");
  const [medications, setMedications] = useState("");
  const [symptomList, setSymptomList] = useState([{ symptom: "", duration: "" }]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSymptom = () => {
    setSymptomList([...symptomList, { symptom: "", duration: "" }]);
  };

  const handleSymptomChange = (index: number, field: "symptom" | "duration", value: string) => {
    const updated = [...symptomList];
    updated[index] = { ...updated[index], [field]: value };
    setSymptomList(updated);
  };

  const handleRemoveSymptom = (index: number) => {
    setSymptomList(symptomList.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: SymptomData = {
      name,
      age: Number(age) || 0,
      gender,
      location,
      height_cm: Number(heightCm) || 0,
      weight_kg: Number(weightKg) || 0,
      symptoms: symptomList.filter(s => s.symptom.trim() !== ""),
      medical_history: medicalHistory.split(",").map(i => i.trim()).filter(i => i),
      current_medication_prescription: medications.split(",").map(i => i.trim()).filter(i => i),
      input_image: imagePreview
    };
    onSubmit(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-500/5 border border-black/5 overflow-hidden"
    >
      <div className="p-8 md:p-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Symptom Checker</h2>
            <p className="text-slate-500 text-sm">Provide details for an accurate AI assessment</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Patient Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-500" /> Name
              </label>
              <input
                type="text" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={name} onChange={e => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-500" /> Age
              </label>
              <input
                type="number" required min="0"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={age} onChange={e => setAge(parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" /> Gender
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
                value={gender} onChange={e => setGender(e.target.value)}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500" /> Location
              </label>
              <input
                type="text" required placeholder="City, State"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={location} onChange={e => setLocation(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-blue-500" /> Height (cm)
              </label>
              <input
                type="number" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={heightCm} onChange={e => setHeightCm(parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Weight className="w-4 h-4 text-blue-500" /> Weight (kg)
              </label>
              <input
                type="number" required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={weightKg} onChange={e => setWeightKg(parseInt(e.target.value))}
              />
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Symptoms List */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" /> Symptoms
              </span>
              <button type="button" onClick={handleAddSymptom} className="text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100">+ Add Symptom</button>
            </label>

            <div className="space-y-3">
              {symptomList.map((sym, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="flex-1">
                    <input type="text" placeholder="E.g., Fever, Cough" required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      value={sym.symptom} onChange={e => handleSymptomChange(index, "symptom", e.target.value)}
                    />
                  </div>
                  <div className="w-1/3">
                    <input type="text" placeholder="Duration (e.g., 3 days)" required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      value={sym.duration} onChange={e => handleSymptomChange(index, "duration", e.target.value)}
                    />
                  </div>
                  {symptomList.length > 1 && (
                    <button type="button" onClick={() => handleRemoveSymptom(index)} className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100">
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Medical History & Meds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-500" /> Medical History (comma separated)
              </label>
              <input
                type="text" placeholder="e.g., Asthma, Diabetes"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={medicalHistory} onChange={e => setMedicalHistory(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Pill className="w-4 h-4 text-blue-500" /> Current Medications (comma separated)
              </label>
              <input
                type="text" placeholder="e.g., Paracetamol 500mg"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={medications} onChange={e => setMedications(e.target.value)}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-500" /> Upload Scan or Report (Optional)
            </label>
            <div className="relative">
              {imagePreview ? (
                <div className="relative w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl flex items-center px-4 gap-3">
                  <img src={imagePreview} alt="Preview" className="w-8 h-8 rounded-lg object-cover" />
                  <span className="text-xs text-slate-500 truncate flex-1">Image uploaded</span>
                  <button
                    type="button" onClick={() => setImagePreview(null)}
                    className="p-1 hover:bg-red-100 text-red-500 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="w-full h-14 bg-slate-50 border border-dashed border-slate-300 rounded-2xl flex items-center justify-center gap-2 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all">
                  <Upload className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-500">Click to upload report or photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:translate-y-0"
          >
            {loading ? (
              <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Analyze Symptoms
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

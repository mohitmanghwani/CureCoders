export interface SymptomData {
  name: string;
  age: number;
  gender: string;
  symptoms: any; // We will update the type usages in SymptomForm to match new format
  medical_history: string[];
  location: string;
  height_cm: number;
  weight_kg: number;
  input_image?: string | null;
  input_medical_report?: string | null;
  current_medication_prescription: string[];
}

export interface AnalysisResult {
  name: string;
  age: number;
  gender: string;
  symptoms_summary: string;
  risk_assessment: {
    potential_condition: string;
    risk_percentage: string;
    risk_level: string;
  };
  weekly_routine_to_follow: {
    diet_recommendations: string[];
    sleep_recommendation: string;
    exercise: string;
  };
  precautions_and_avoid: string[];
  suggested_tests: string[];
  myths_and_misconceptions: string[];
  transmission_details: {
    is_transmitted: boolean;
    transmission_mediums: string[];
  };
}

export async function analyzeSymptoms(data: SymptomData): Promise<AnalysisResult> {
  const response = await fetch("/api/analysis/analyze-symptoms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input: data })
  });
  if (!response.ok) throw new Error("Failed to analyze symptoms");
  const result = await response.json();
  return result.output;
}

export async function getNearbyHospitals(category: string, location: { lat: number; lng: number } | string) {
  const locationStr = typeof location === "string" ? location : `${location.lat},${location.lng}`;
  const response = await fetch(`/api/hospitals/nearby?category=${encodeURIComponent(category)}&location=${encodeURIComponent(locationStr)}`);
  if (!response.ok) throw new Error("Failed to fetch hospitals");
  return response.json();
}

export async function chatWithAI(history: { role: "user" | "model"; parts: { text: string }[] }[], message: string) {
  const response = await fetch("/api/chat/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ history, message })
  });
  if (!response.ok) throw new Error("Failed to chat with AI");
  const data = await response.json();
  return data.text;
}


import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SymptomForm } from "./SymptomForm";
import { RiskAnalysis } from "./RiskAnalysis";
import { AIChat } from "./AIChat";
import { HospitalFinder } from "./HospitalFinder";
import { AnalysisResult, SymptomData, analyzeSymptoms } from "../services/geminiService";
import { Activity, MessageSquare, MapPin, ShieldCheck, ChevronRight } from "lucide-react";

export const Dashboard: React.FC = () => {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [symptomData, setSymptomData] = useState<SymptomData | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "analysis" | "chat" | "hospitals">("form");

  const handleSymptomSubmit = async (data: SymptomData) => {
    setLoading(true);
    setSymptomData(data);
    try {
      const result = await analyzeSymptoms(data);
      setAnalysis(result);
      setActiveTab("analysis");
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "form", label: "Check Symptoms", icon: Activity },
    { id: "analysis", label: "Risk Analysis", icon: ShieldCheck, disabled: !analysis },
    { id: "chat", label: "AI Consultation", icon: MessageSquare, disabled: !analysis },
    { id: "hospitals", label: "Nearby Hospitals", icon: MapPin, disabled: !analysis },
  ];

  return (
    <div className="space-y-8">
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-white/50 backdrop-blur-sm rounded-2xl border border-black/5 shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            disabled={tab.disabled}
            onClick={() => setActiveTab(tab.id as any)}
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all
              ${activeTab === tab.id
                ? "bg-white text-blue-600 shadow-md shadow-blue-500/10"
                : "text-slate-500 hover:text-slate-700 hover:bg-white/50"}
              ${tab.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
            `}
          >
            <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? "text-blue-500" : ""}`} />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "form" && (
            <div className="max-w-3xl mx-auto">
              <SymptomForm onSubmit={handleSymptomSubmit} loading={loading} />
            </div>
          )}

          {activeTab === "analysis" && analysis && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <RiskAnalysis analysis={analysis} />
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-500" />
                    Suggested Tests
                  </h3>
                  <div className="space-y-3">
                    {analysis.suggested_tests?.map((test, i) => (
                      <div
                        key={i}
                        className="w-full text-left p-3 rounded-xl bg-slate-50 text-sm text-slate-600 group flex items-center justify-between"
                      >
                        <span className="line-clamp-2">{test}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveTab("chat")}
                    className="mt-4 w-full py-3 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-100 transition-colors"
                  >
                    Discuss with AI Assistant
                  </button>
                </div>
                <button
                  onClick={() => setActiveTab("hospitals")}
                  className="w-full p-6 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all group"
                >
                  <MapPin className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-lg mb-1">Find Medical Care</h3>
                  <p className="text-emerald-50/80 text-sm">Locate nearest facilities.</p>
                </button>
              </div>
            </div>
          )}

          {activeTab === "chat" && analysis && (
            <div className="max-w-4xl mx-auto">
              <AIChat initialQuestions={["I've reviewed your symptoms.", "How can I help you today?"]} symptomData={symptomData!} />
            </div>
          )}

          {activeTab === "hospitals" && analysis && (
            <div className="max-w-5xl mx-auto">
              <HospitalFinder category={analysis.risk_assessment.potential_condition} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

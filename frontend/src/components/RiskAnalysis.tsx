import React from "react";
import { motion } from "motion/react";
import { AnalysisResult } from "../services/geminiService";
import { ShieldAlert, CheckCircle2, Info, AlertTriangle, Utensils, Footprints, Heart, ListChecks } from "lucide-react";

interface RiskAnalysisProps {
  analysis: AnalysisResult;
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ analysis }) => {
  const riskConfig: any = {
    low: { color: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50", icon: CheckCircle2, label: "Low Risk" },
    medium: { color: "bg-yellow-500", text: "text-yellow-700", bg: "bg-yellow-50", icon: Info, label: "Medium Risk" },
    high: { color: "bg-orange-500", text: "text-orange-700", bg: "bg-orange-50", icon: AlertTriangle, label: "High Risk" },
    emergency: { color: "bg-red-600", text: "text-red-700", bg: "bg-red-50", icon: ShieldAlert, label: "Emergency" },
  };

  const level = analysis.risk_assessment?.risk_level?.toLowerCase() || "medium";
  const config = riskConfig[level] || riskConfig.medium;

  return (
    <div className="space-y-8">
      {/* Risk Score Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`${config.bg} border border-black/5 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden`}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className={`${config.color} w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg shadow-black/10`}>
              <config.icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <span className={`text-sm font-bold uppercase tracking-wider ${config.text} opacity-80`}>Assessment Result ({analysis.risk_assessment?.risk_percentage})</span>
              <h2 className={`text-4xl font-black ${config.text} mt-1`}>{config.label}</h2>
            </div>
          </div>
          <div className="bg-white/60 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/50">
            <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Potential Condition</span>
            <p className="text-lg font-bold text-slate-800">{analysis.risk_assessment?.potential_condition}</p>
          </div>
        </div>

        {level === "emergency" && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-6 p-4 bg-red-600 text-white rounded-2xl font-bold text-center shadow-lg shadow-red-600/20"
          >
            URGENT: Please contact emergency services or visit the nearest ER immediately.
          </motion.div>
        )}
      </motion.div>

      <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-2">Symptoms Summary</h3>
        <p className="text-slate-600 text-sm leading-relaxed">{analysis.symptoms_summary}</p>
      </div>

      {/* Suggestions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SuggestionCard
          title="Diet Recommendations"
          items={analysis.weekly_routine_to_follow?.diet_recommendations || []}
          icon={Utensils}
          color="emerald"
        />
        <SuggestionCard
          title="Precautions to Avoid"
          items={analysis.precautions_and_avoid || []}
          icon={ShieldAlert}
          color="rose"
        />
        <SuggestionCard
          title="Myths vs Facts"
          items={analysis.myths_and_misconceptions || []}
          icon={Info}
          color="violet"
        />
        <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm col-span-1 md:col-span-2 flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Footprints className="w-4 h-4 text-blue-500" /> Exercise
            </h4>
            <p className="text-sm text-slate-600">{analysis.weekly_routine_to_follow?.exercise}</p>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Heart className="w-4 h-4 text-blue-500" /> Sleep
            </h4>
            <p className="text-sm text-slate-600">{analysis.weekly_routine_to_follow?.sleep_recommendation}</p>
          </div>
        </div>
        {analysis.transmission_details && (
          <div className="bg-rose-50 rounded-3xl p-6 border border-rose-100 col-span-1 md:col-span-2">
            <h4 className="font-bold text-rose-800 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> Transmission Info
            </h4>
            <p className="text-sm text-rose-700 mb-2">Transmittable: {analysis.transmission_details.is_transmitted ? "Yes" : "No"}</p>
            {analysis.transmission_details.is_transmitted && (
              <ul className="list-disc pl-5 text-sm text-rose-700 space-y-1">
                {analysis.transmission_details.transmission_mediums.map((m, i) => <li key={i}>{m}</li>)}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const SuggestionCard = ({ title, items, icon: Icon, color }: any) => {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    violet: "bg-violet-50 text-violet-600 border-violet-100",
    rose: "bg-rose-50 text-rose-600 border-rose-100",
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-xl ${colors[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-bold text-slate-800">{title}</h3>
      </div>
      <ul className="space-y-3">
        {items.map((item: string, i: number) => (
          <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

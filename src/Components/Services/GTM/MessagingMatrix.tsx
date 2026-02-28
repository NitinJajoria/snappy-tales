"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, AlertTriangle, Lightbulb, CheckCircle } from "lucide-react";

const personas = [
  {
    id: "execs",
    label: "Executives",
    desc: "CEO, CFO, CRO",
    pain: "Inefficiency & Burn Rate",
    value: "Predictable Revenue Engine",
    proof: "Case Study: 300% ROI"
  },
  {
    id: "users",
    label: "End Users",
    desc: "Marketing Managers, SDRs",
    pain: "Manual Work & Complexity",
    value: "Automation & Ease of Use",
    proof: "G2 Crowd Reviews"
  },
  {
    id: "tech",
    label: "Technical",
    desc: "CTO, VP Engineering",
    pain: "Security & Integration",
    value: "API-First & Enterprise Ready",
    proof: "SOC2 Compliance Report"
  }
];

export default function MessagingMatrix() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-24 bg-gray-50 dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Messaging <span className="text-[#F4C906]">Matrix</span></h2>
        <p className="text-gray-600 dark:text-gray-400 mb-12">Speak the right language to the right people.</p>
        
        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {personas.map((persona, i) => (
              <button
                key={persona.id}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-3 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                  activeTab === i
                    ? "bg-[#F4C906] text-black shadow-lg scale-105"
                    : "bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/10 text-gray-500 hover:border-[#F4C906]"
                }`}
              >
                <Users size={16} />
                {persona.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-3 gap-6"
              >
                {/* Pain Point */}
                <div className="bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <AlertTriangle size={24} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Pain Point</h3>
                  <p className="text-xl font-bold">{personas[activeTab].pain}</p>
                </div>

                {/* Value Prop */}
                <div className="bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border-2 border-[#F4C906] shadow-xl relative transform md:-translate-y-4 z-10">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F4C906] text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
                    Key Message
                  </div>
                  <div className="w-12 h-12 bg-[#F4C906]/20 text-[#F4C906] rounded-full flex items-center justify-center mb-6 mx-auto">
                    <Lightbulb size={24} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Value Prop</h3>
                  <p className="text-xl font-bold">{personas[activeTab].value}</p>
                </div>

                {/* Proof Point */}
                <div className="bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 text-green-500 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <CheckCircle size={24} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-2">Proof Point</h3>
                  <p className="text-xl font-bold">{personas[activeTab].proof}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

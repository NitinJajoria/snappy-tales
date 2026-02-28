"use client";

import { motion } from "framer-motion";

export default function FunnelVisualization() {
  const stages = [
    { label: "Awareness", detail: "1.2M impressions", width: 100 },
    { label: "Interest", detail: "320k site visits", width: 80 },
    { label: "Consideration", detail: "48k product views", width: 60 },
    { label: "Conversion", detail: "9.6k trials", width: 40 },
    { label: "Retention", detail: "6.4k active users", width: 20 },
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#050505] text-black dark:text-white overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-6">Full-Funnel <span className="text-[#F4C906]">Optimization</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Most agencies stop at the click. We optimize the entire journey from first touch to lifetime value.
          </p>
          <ul className="space-y-4">
            {["Acquisition: Lower CPA", "Activation: Higher Conversion", "Retention: Lower Churn", "Referral: Viral Loops", "Revenue: Higher LTV"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-lg">
                <div className="w-2 h-2 rounded-full bg-[#F4C906]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-80">
            {stages.map((stage, i) => (
              <motion.div
                key={stage.label}
                initial={{ width: "0%" }}
                whileInView={{ width: `${stage.width}%` }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="mx-auto h-16 mb-2 rounded-lg flex items-center justify-center text-black font-bold shadow-lg"
                style={{ backgroundColor: `rgba(244, 201, 6, ${1 - i * 0.15})` }}
              >
                <div className="text-center">
                  <div className="text-sm uppercase tracking-wider">{stage.label}</div>
                  <div className="text-xs font-semibold">{stage.detail}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

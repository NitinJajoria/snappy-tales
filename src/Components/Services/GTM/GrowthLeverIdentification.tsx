"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const levers = [
  { label: "Quick Win", top: "22%", left: "20%", type: "quick-win", desc: "Low Effort, Low Impact" }, // Actually Quick Win is usually Low Effort, High Impact? Let's assume standard matrix
  // Standard Matrix:
  // Top-Left: High Impact, Low Effort (Quick Wins)
  // Top-Right: High Impact, High Effort (Major Projects)
  // Bottom-Left: Low Impact, Low Effort (Fill-ins)
  // Bottom-Right: Low Impact, High Effort (Thankless Tasks)
  
  // Let's adjust positions to match a standard grid
  { label: "Pricing Page Opt", top: "20%", left: "20%", type: "quick-win", impact: "High", effort: "Low" },
  { label: "New Market Entry", top: "20%", left: "80%", type: "major", impact: "High", effort: "High" },
  { label: "Social Hygiene", top: "80%", left: "20%", type: "fill-in", impact: "Low", effort: "Low" },
  { label: "Custom CRM Build", top: "80%", left: "80%", type: "thankless", impact: "Low", effort: "High" },
  
  { label: "Email Drip", top: "35%", left: "30%", type: "quick-win", impact: "High", effort: "Low" },
  { label: "Partner Program", top: "40%", left: "70%", type: "major", impact: "High", effort: "High" },
];

export default function GrowthLeverIdentification() {
  const [hoveredLever, setHoveredLever] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Finding <span className="text-[#F4C906]">Levers</span></h2>
        <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
          We prioritize initiatives based on ICE scores (Impact, Confidence, Ease) to focus on what moves the needle.
        </p>
        
        <div className="w-full max-w-4xl mx-auto aspect-[4/3] md:aspect-video bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-xl relative overflow-hidden shadow-inner">
           
           {/* Grid Lines */}
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-px bg-gray-300 dark:bg-white/10" />
           </div>
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="h-full w-px bg-gray-300 dark:bg-white/10" />
           </div>

           {/* Labels */}
           <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold uppercase tracking-widest text-gray-400">Impact</div>
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-widest text-gray-400">Effort</div>

           {/* Quadrant Labels */}
           <div className="absolute top-4 left-4 text-sm font-bold text-green-500 uppercase tracking-wider opacity-50">Quick Wins</div>
           <div className="absolute top-4 right-4 text-sm font-bold text-[#F4C906] uppercase tracking-wider opacity-50">Strategic Bets</div>
           <div className="absolute bottom-4 left-4 text-sm font-bold text-gray-400 uppercase tracking-wider opacity-50">Fill-ins</div>
           <div className="absolute bottom-4 right-4 text-sm font-bold text-red-500 uppercase tracking-wider opacity-50">Thankless Tasks</div>

           {/* Levers */}
           {levers.map((lever, i) => (
             <motion.div 
               key={i}
               initial={{ scale: 0 }}
               whileInView={{ scale: 1 }}
               transition={{ delay: i * 0.1, type: "spring" }}
               className="absolute cursor-pointer" 
               style={{ top: lever.top, left: lever.left }}
               onMouseEnter={() => setHoveredLever(i)}
               onMouseLeave={() => setHoveredLever(null)}
             >
               <div className={`w-4 h-4 rounded-full border-2 border-white dark:border-[#111] shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                 hoveredLever === i ? "bg-[#F4C906] scale-150" : "bg-gray-400 dark:bg-white/50"
               }`} />
               
               {/* Tooltip */}
               {hoveredLever === i && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="absolute top-6 left-1/2 -translate-x-1/2 bg-white dark:bg-black text-xs p-2 rounded shadow-xl border border-gray-200 dark:border-white/20 whitespace-nowrap z-20"
                 >
                   <div className="font-bold mb-1">{lever.label}</div>
                   <div className="text-gray-500">{lever.impact} Impact / {lever.effort} Effort</div>
                 </motion.div>
               )}
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

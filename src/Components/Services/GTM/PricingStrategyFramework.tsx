"use client";

import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";

const strategies = [
  {
    name: "Cost-Plus",
    desc: "Simple markup on costs.",
    pros: ["Easy to calculate", "Ensures margin"],
    cons: ["Ignores value", "Leaves money on table"],
    color: "bg-gray-100 dark:bg-gray-800",
    border: "border-gray-200 dark:border-white/10"
  },
  {
    name: "Competitor-Based",
    desc: "Pegged to market rates.",
    pros: ["Market aligned", "Safe bet"],
    cons: ["Race to bottom", "Commoditizing"],
    color: "bg-gray-100 dark:bg-gray-800",
    border: "border-gray-200 dark:border-white/10"
  },
  {
    name: "Value-Based",
    desc: "Price based on ROI delivered.",
    pros: ["Maximizes profit", "Aligns incentives"],
    cons: ["Hard to quantify", "Requires trust"],
    color: "bg-[#F4C906]/5 dark:bg-[#F4C906]/10",
    border: "border-[#F4C906]",
    recommended: true
  }
];

export default function PricingStrategyFramework() {
  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Pricing <span className="text-[#F4C906]">Psychology</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Price is more than a number—it's a signal. We help you choose the model that maximizes capture.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {strategies.map((strat, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: i * 0.2 }}
               whileHover={{ y: -10 }}
               className={`relative p-8 rounded-2xl border ${strat.border} ${strat.color} transition-all duration-300`}
             >
               {strat.recommended && (
                 <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ delay: 0.5, type: "spring" }}
                   className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F4C906] text-black text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-lg"
                 >
                   Recommended
                 </motion.div>
               )}
               
               <h3 className="text-2xl font-bold mb-2">{strat.name}</h3>
               <p className="text-gray-600 dark:text-gray-400 mb-8 h-10">{strat.desc}</p>
               
               <div className="text-left space-y-4">
                 <div>
                   <div className="flex items-center gap-2 text-sm font-bold text-green-600 dark:text-green-400 mb-2 uppercase tracking-wider">
                     <Check size={14} /> Pros
                   </div>
                   <ul className="list-disc list-inside text-sm space-y-1 text-gray-700 dark:text-gray-300 pl-1">
                     {strat.pros.map((pro, idx) => <li key={idx}>{pro}</li>)}
                   </ul>
                 </div>
                 
                 <div className="pt-4 border-t border-gray-200 dark:border-white/10">
                   <div className="flex items-center gap-2 text-sm font-bold text-red-500 dark:text-red-400 mb-2 uppercase tracking-wider">
                     <Info size={14} /> Cons
                   </div>
                   <ul className="list-disc list-inside text-sm space-y-1 text-gray-700 dark:text-gray-300 pl-1">
                     {strat.cons.map((con, idx) => <li key={idx}>{con}</li>)}
                   </ul>
                 </div>
               </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

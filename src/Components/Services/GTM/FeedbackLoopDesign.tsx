"use client";

import { motion } from "framer-motion";
import { MessageSquare, Settings, Megaphone, Users, RefreshCw } from "lucide-react";

const loops = [
  { label: "Customer Signals", detail: "NPS, churn, support tags", icon: Users, color: "text-blue-500" },
  { label: "Product Updates", detail: "Activation, onboarding, UX", icon: Settings, color: "text-purple-500" },
  { label: "Marketing", detail: "Messaging, value proofs", icon: Megaphone, color: "text-[#F4C906]" },
  { label: "Sales Enablement", detail: "Playbooks, demos, scripts", icon: MessageSquare, color: "text-green-500" },
];

export default function FeedbackLoopDesign() {
  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <h2 className="text-4xl font-bold mb-4">Learning <span className="text-[#F4C906]">Loops</span></h2>
            <p className="text-gray-600 dark:text-gray-400 mb-16">The faster you learn, the faster you grow.</p>
        </motion.div>
        
        <div className="relative max-w-4xl mx-auto min-h-[400px] md:min-h-[600px] flex items-center justify-center">
          
          {/* Central Hub */}
          <div className="absolute z-20 w-32 h-32 bg-white dark:bg-[#111] rounded-full border-4 border-[#F4C906] flex items-center justify-center shadow-[0_0_30px_rgba(244,201,6,0.3)]">
            <RefreshCw size={40} className="text-[#F4C906] animate-spin-slow" />
          </div>

          {/* Orbiting Nodes Container */}
          <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-dashed border-gray-300 dark:border-white/10 animate-spin-slow-reverse">
            {loops.map((loop, i) => {
              const angle = (i * 360) / loops.length;
              return (
                <div 
                  key={i}
                  className="absolute inset-0 pointer-events-none"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div 
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 pointer-events-auto"
                  >
                    <div className="animate-spin-slow">
                        <motion.div 
                          style={{ transform: `rotate(-${angle}deg)` }}
                          whileHover={{ scale: 1.1 }}
                          className="w-48 bg-white dark:bg-[#111] p-4 rounded-xl border border-gray-200 dark:border-white/10 shadow-lg text-center relative z-10"
                        >
                          <div className={`w-10 h-10 mx-auto ${loop.color} bg-current/10 rounded-full flex items-center justify-center mb-2`}>
                            <loop.icon size={20} />
                          </div>
                          <div className="font-bold text-sm mb-1">{loop.label}</div>
                          <div className="text-[10px] text-gray-500 uppercase tracking-wide">{loop.detail.split(",")[0]}</div>
                        </motion.div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
        
        {/* Mobile Grid Fallback */}
        <div className="md:hidden grid grid-cols-1 gap-4 mt-8">
           {loops.map((loop, i) => (
             <div key={i} className="bg-gray-50 dark:bg-[#111] p-4 rounded-xl border border-gray-200 dark:border-white/10 flex items-center gap-4">
               <div className={`w-10 h-10 ${loop.color} bg-current/10 rounded-full flex items-center justify-center flex-shrink-0`}>
                  <loop.icon size={20} />
               </div>
               <div className="text-left">
                 <div className="font-bold">{loop.label}</div>
                 <div className="text-xs text-gray-500">{loop.detail}</div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

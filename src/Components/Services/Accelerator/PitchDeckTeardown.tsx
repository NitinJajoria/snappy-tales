"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

export default function PitchDeckTeardown() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-12">The Perfect <span className="text-[#F4C906]">Pitch</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Before */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#111] p-8 rounded-xl border border-red-900/30 opacity-70 hover:opacity-100 transition-opacity"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-red-500 font-bold text-xl">Before</h3>
              <X className="text-red-500" />
            </div>
            
            <div className="aspect-video bg-black/50 rounded-lg flex flex-col items-center justify-center text-gray-600 border border-white/5 mb-6 relative overflow-hidden group">
               <div className="absolute inset-0 flex flex-col gap-2 p-4 opacity-30 blur-sm scale-95">
                 <div className="h-4 w-3/4 bg-gray-700 rounded" />
                 <div className="h-4 w-1/2 bg-gray-700 rounded" />
                 <div className="h-32 w-full bg-gray-700 rounded mt-4" />
               </div>
               <span className="relative z-10 font-mono text-sm">Generic & Cluttered</span>
            </div>
            
            <ul className="text-left space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2"><X size={14} /> Too much text</li>
              <li className="flex items-center gap-2"><X size={14} /> Unclear value prop</li>
              <li className="flex items-center gap-2"><X size={14} /> Weak market sizing</li>
            </ul>
          </motion.div>

          {/* After */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#111] p-8 rounded-xl border border-[#F4C906]/50 shadow-[0_0_30px_rgba(244,201,6,0.1)] relative"
          >
             <div className="absolute -top-4 -right-4 bg-[#F4C906] text-black font-bold px-4 py-1 rounded-full text-sm shadow-lg rotate-3">
               Funded
             </div>
             
             <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#F4C906] font-bold text-xl">After</h3>
              <Check className="text-[#F4C906]" />
            </div>

             <div className="aspect-video bg-gradient-to-br from-gray-800 to-black rounded-lg flex flex-col items-center justify-center text-white border border-white/10 mb-6 relative overflow-hidden group cursor-pointer">
               <motion.div 
                 className="absolute inset-0 bg-[#F4C906]/5"
                 whileHover={{ opacity: 0.2 }}
               />
               <h4 className="font-serif text-2xl mb-2 relative z-10">Compelling Narrative</h4>
               <p className="text-gray-400 text-sm relative z-10">Data-driven & Emotional</p>
             </div>

             <ul className="text-left space-y-2 text-sm text-gray-300">
              <li className="flex items-center gap-2 text-[#F4C906]"><Check size={14} /> Clear problem/solution</li>
              <li className="flex items-center gap-2 text-[#F4C906]"><Check size={14} /> Defensible moat</li>
              <li className="flex items-center gap-2 text-[#F4C906]"><Check size={14} /> Strong traction signals</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

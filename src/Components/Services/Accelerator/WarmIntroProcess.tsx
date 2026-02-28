"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, UserCheck, MessageSquare } from "lucide-react";

export default function WarmIntroProcess() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-8">No Cold <span className="text-[#F4C906]">Outreach</span></h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            We leverage our reputation to get you in the room. Warm intros imply trust, significantly increasing conversion.
          </p>
        </motion.div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto mb-16">
           {/* Step 1 */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-[#111] p-6 rounded-xl border border-white/10 w-full md:w-1/3 relative"
           >
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-800 text-xs px-3 py-1 rounded-full uppercase">Step 1</div>
             <Mail className="mx-auto mb-4 text-gray-400" size={32} />
             <div className="font-bold mb-1">Curated List</div>
             <div className="text-xs text-gray-500">Targeting right fit investors</div>
           </motion.div>

           <ArrowRight className="hidden md:block text-gray-600" />

           {/* Step 2 */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-[#111] p-6 rounded-xl border border-[#F4C906] shadow-[0_0_20px_rgba(244,201,6,0.1)] w-full md:w-1/3 relative"
           >
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F4C906] text-black font-bold text-xs px-3 py-1 rounded-full uppercase">Step 2</div>
             <UserCheck className="mx-auto mb-4 text-[#F4C906]" size={32} />
             <div className="font-bold mb-1">Partner Intro</div>
             <div className="text-xs text-gray-400">Vouching for your quality</div>
           </motion.div>

           <ArrowRight className="hidden md:block text-gray-600" />

           {/* Step 3 */}
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
             className="bg-[#111] p-6 rounded-xl border border-white/10 w-full md:w-1/3 relative"
           >
             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-800 text-xs px-3 py-1 rounded-full uppercase">Step 3</div>
             <MessageSquare className="mx-auto mb-4 text-gray-400" size={32} />
             <div className="font-bold mb-1">Meeting Booked</div>
             <div className="text-xs text-gray-500">High-intent conversation</div>
           </motion.div>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="inline-block bg-[#111] px-12 py-6 rounded-2xl border border-[#F4C906]/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#F4C906]/5 animate-pulse" />
          <div className="relative z-10">
            <div className="text-gray-400 text-sm uppercase tracking-widest mb-2">Average Response Rate</div>
            <span className="text-[#F4C906] font-bold text-5xl">85%</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

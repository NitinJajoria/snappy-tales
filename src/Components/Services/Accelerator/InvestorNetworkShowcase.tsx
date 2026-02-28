"use client";

import { motion } from "framer-motion";

const partners = [
  "NorthBridge", "Summit Ventures", "Atlas Fund", "Spark Capital",
  "Founders Grid", "BluePeak", "Momentum Labs", "SignalWorks",
  "Apex Global", "Venture Core", "Horizon Partners", "Catalyst VC"
];

export default function InvestorNetworkShowcase() {
  return (
    <section className="py-24 bg-[#111] text-white overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-4">The <span className="text-[#F4C906]">Circle</span></h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Access to 30+ top-tier accelerators and funds. We open doors that remain closed to others.</p>
        </motion.div>
        
        <div className="relative max-w-6xl mx-auto">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#111] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#111] to-transparent z-10" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-80">
            {partners.map((partner, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, borderColor: "rgba(244, 201, 6, 0.5)", backgroundColor: "rgba(255,255,255,0.08)" }}
                className="h-24 bg-white/5 flex items-center justify-center border border-white/5 rounded-lg transition-all cursor-default"
              >
                <span className="text-gray-300 font-serif italic text-xl">{partner}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

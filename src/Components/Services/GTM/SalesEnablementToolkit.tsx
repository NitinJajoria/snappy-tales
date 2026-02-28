"use client";

import { motion } from "framer-motion";
import { FileText, Video, Mic, Mail, Presentation, Calculator, FileCheck, Layers } from "lucide-react";

const assets = [
  { name: "Decks", icon: Presentation, type: "PPTX" },
  { name: "One-pagers", icon: FileText, type: "PDF" },
  { name: "Battlecards", icon: Layers, type: "PDF" },
  { name: "Scripts", icon: Mic, type: "DOCX" },
  { name: "Email Templates", icon: Mail, type: "HTML" },
  { name: "Case Studies", icon: FileCheck, type: "PDF" },
  { name: "Demo Flows", icon: Video, type: "MP4" },
  { name: "ROI Calculators", icon: Calculator, type: "XLSX" }
];

export default function SalesEnablementToolkit() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Sales <span className="text-[#F4C906]">Arsenal</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Equip your team with the weapons they need to win. We build a complete library of high-converting assets.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {assets.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="group bg-white dark:bg-[#0A0A0A] p-6 rounded-xl border border-gray-200 dark:border-white/5 hover:border-[#F4C906] hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-3 right-3 text-[10px] font-bold text-gray-300 dark:text-gray-600 uppercase">
                {item.type}
              </div>
              
              <div className="w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#F4C906] group-hover:text-black transition-colors">
                <item.icon size={24} />
              </div>
              
              <h3 className="font-bold text-lg group-hover:text-[#F4C906] transition-colors text-left">{item.name}</h3>
              
              <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

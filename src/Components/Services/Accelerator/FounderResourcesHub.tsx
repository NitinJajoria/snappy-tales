"use client";

import { motion } from "framer-motion";
import { FileText, Download, Calculator, Mail } from "lucide-react";

const resources = [
  { title: "Financial Models", icon: Calculator, type: "Template", size: "2.4 MB" },
  { title: "Email Scripts", icon: Mail, type: "PDF Guide", size: "1.1 MB" },
  { title: "Term Sheet Guide", icon: FileText, type: "Playbook", size: "4.5 MB" },
];

export default function FounderResourcesHub() {
  return (
    <section className="py-24 bg-[#111] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-12">Resource <span className="text-[#F4C906]">Vault</span></h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
           {resources.map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               whileHover={{ y: -5 }}
               className="p-8 bg-[#0A0A0A] border border-white/10 rounded-2xl group cursor-pointer hover:shadow-[0_0_30px_rgba(244,201,6,0.1)] transition-all relative overflow-hidden"
             >
               <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Download className="text-[#F4C906]" size={20} />
               </div>

               <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:bg-[#F4C906] transition-colors">
                 <item.icon size={32} className="text-gray-300 group-hover:text-black transition-colors" />
               </div>
               
               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
               <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
                 <span>{item.type}</span>
                 <span className="w-1 h-1 bg-gray-700 rounded-full" />
                 <span>{item.size}</span>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

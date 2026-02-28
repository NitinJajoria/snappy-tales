"use client";

import { motion } from "framer-motion";
import { CheckSquare, Square, FileText, BarChart, Users, Database } from "lucide-react";
import { useState } from "react";

const items = [
  { id: 1, label: "Data Room Structured", icon: Database, status: "Ready" },
  { id: 2, label: "Financial Model Validated", icon: BarChart, status: "In Progress" },
  { id: 3, label: "Cap Table Cleaned", icon: Users, status: "Ready" },
  { id: 4, label: "Target List Built", icon: FileText, status: "Ready" }
];

export default function FundraisingPrepChecklist() {
  const [checked, setChecked] = useState<number[]>([1, 3, 4]);

  const toggleCheck = (id: number) => {
    if (checked.includes(id)) {
      setChecked(checked.filter(i => i !== id));
    } else {
      setChecked([...checked, id]);
    }
  };

  return (
    <section className="py-24 bg-[#111] text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
           <h2 className="text-4xl font-serif mb-4">Readiness <span className="text-[#F4C906]">Check</span></h2>
           <p className="text-gray-400">Before we make a single intro, we ensure you are bulletproof.</p>
        </motion.div>

         <div className="max-w-3xl mx-auto grid gap-4">
           {items.map((item, i) => (
             <motion.div 
               key={item.id}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               onClick={() => toggleCheck(item.id)}
               className={`flex items-center gap-6 p-6 bg-[#0A0A0A] border rounded-xl cursor-pointer transition-all duration-300 ${checked.includes(item.id) ? 'border-[#F4C906]/50 bg-[#F4C906]/5' : 'border-white/5 hover:border-white/20'}`}
             >
               <div className={`p-3 rounded-lg ${checked.includes(item.id) ? 'bg-[#F4C906] text-black' : 'bg-white/5 text-gray-500'}`}>
                 <item.icon size={24} />
               </div>
               
               <div className="flex-1">
                 <div className={`font-bold text-lg ${checked.includes(item.id) ? 'text-white' : 'text-gray-400'}`}>{item.label}</div>
               </div>

               <div className="text-[#F4C906]">
                 {checked.includes(item.id) ? <CheckSquare size={28} /> : <Square size={28} className="text-gray-600" />}
               </div>
             </motion.div>
           ))}
         </div>
      </div>
    </section>
  );
}

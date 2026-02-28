"use client";

import { motion } from "framer-motion";
import { Mic, Layout, MessageCircle, Lightbulb } from "lucide-react";

const modules = [
  { title: "Story Arc", icon: Lightbulb, desc: "Crafting the emotional hook that grabs investors." },
  { title: "Slide Design", icon: Layout, desc: "Visual hierarchy that guides the eye and mind." },
  { title: "Pitch Delivery", icon: Mic, desc: "Voice modulation, pacing, and presence coaching." },
  { title: "Q&A Strategy", icon: MessageCircle, desc: "Handling objections and turning skeptics into believers." }
];

export default function FounderCoachingProgram() {
  return (
    <section className="py-24 bg-[#111] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-12">Founder <span className="text-[#F4C906]">Coaching</span></h2>
        </motion.div>
        
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {modules.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 bg-[#0A0A0A] border border-white/10 rounded-xl hover:border-[#F4C906] transition-all group cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#F4C906] group-hover:text-black transition-colors">
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

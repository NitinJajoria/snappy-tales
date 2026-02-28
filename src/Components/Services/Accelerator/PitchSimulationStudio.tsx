"use client";

import { motion } from "framer-motion";
import { Users, Swords, Scale } from "lucide-react";

const sessions = [
  { 
    title: "Partner Panel", 
    focus: "Market size and defensibility",
    icon: Users,
    desc: "3-on-1 rapid fire questions simulating a top-tier VC partner meeting."
  },
  { 
    title: "Operator Round", 
    focus: "GTM execution and pipeline quality",
    icon: Swords,
    desc: "Deep dive into your metrics, unit economics, and growth channels."
  },
  { 
    title: "Capital Committee", 
    focus: "Financial model and risk",
    icon: Scale,
    desc: "Stress-testing your assumptions, burn rate, and capital efficiency."
  },
];

export default function PitchSimulationStudio() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-6">Pitch <span className="text-[#F4C906]">Dojo</span></h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Mock investor meetings to handle the toughest objections before they happen.</p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {sessions.map((session, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-[#111] border border-white/10 rounded-2xl p-8 text-left group hover:border-[#F4C906] transition-all"
            >
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 text-[#F4C906] group-hover:scale-110 transition-transform">
                <session.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#F4C906] transition-colors">{session.title}</h3>
              <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">{session.focus}</div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {session.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

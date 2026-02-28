"use client";

import { Compass, Microscope, Palette, Diamond, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const phases = [
  { icon: <Compass />, title: "Discovery", desc: "Understanding your core" },
  { icon: <Microscope />, title: "Research", desc: "Analyzing the landscape" },
  { icon: <Palette />, title: "Concepts", desc: "Exploring visual directions" },
  { icon: <Diamond />, title: "Refinement", desc: "Polishing the gem" },
  { icon: <Rocket />, title: "Delivery", desc: "Launching your brand" }
];

export default function DesignProcessVisualized() {
  return (
    <section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-20">The Creative <span className="text-[#F4C906]">Journey</span></h2>
        
        <div className="flex flex-col md:flex-row justify-between items-center relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-black/10 dark:bg-white/10 -z-10" />
          
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            className="flex flex-col items-center text-center bg-white dark:bg-[#050505] p-4 z-10"
            >
            <div className="w-16 h-16 rounded-full bg-black/5 dark:bg-[#111] border border-[#F4C906] flex items-center justify-center text-[#F4C906] mb-4 shadow-[0_0_15px_rgba(244,201,6,0.3)]">
                {phase.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{phase.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

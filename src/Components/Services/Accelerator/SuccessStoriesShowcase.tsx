"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  { amount: "$2.5M", round: "Seed Round", quote: "They didn't just intro us, they rebuilt our entire narrative.", founder: "Alex T.", company: "FinFlow" },
  { amount: "$4.2M", round: "Seed Extension", quote: "The partner prep sessions were harder than the actual VC meetings.", founder: "Sarah K.", company: "DataSync" },
  { amount: "$1.8M", round: "Pre-Seed", quote: "We went from 0 to term sheet in 6 weeks with their process.", founder: "James L.", company: "HealthAI" },
];

export default function SuccessStoriesShowcase() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-serif mb-16">Success <span className="text-[#F4C906]">Stories</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
           {stories.map((story, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-8 border border-white/10 rounded-2xl bg-[#111] relative hover:border-[#F4C906]/30 transition-colors"
             >
               <Quote className="absolute top-6 left-6 text-white/10" size={48} />
               
               <div className="relative z-10">
                 <div className="text-5xl font-serif text-[#F4C906] mb-2">{story.amount}</div>
                 <div className="text-gray-400 text-sm uppercase tracking-widest mb-8">{story.round}</div>
                 
                 <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">"{story.quote}"</p>
                 
                 <div className="border-t border-white/5 pt-6 flex items-center justify-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900" />
                   <div className="text-left">
                     <div className="font-bold text-sm">{story.founder}</div>
                     <div className="text-xs text-gray-500">{story.company}</div>
                   </div>
                 </div>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Users, MessageSquare, DollarSign, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const pillars = [
  { 
    title: "Market", 
    desc: "Who needs you?", 
    detail: "Ideal Customer Profile (ICP), Total Addressable Market (TAM), & Competitive Landscape.",
    icon: Users 
  },
  { 
    title: "Message", 
    desc: "Why choose you?", 
    detail: "Unique Value Proposition, Strategic Narrative, & Positioning Statement.",
    icon: MessageSquare 
  },
  { 
    title: "Model", 
    desc: "How do you charge?", 
    detail: "Pricing Strategy, Packaging, & Revenue Architecture.",
    icon: DollarSign 
  },
  { 
    title: "Motion", 
    desc: "How do you sell?", 
    detail: "Sales Process, Distribution Channels, & Growth Loops.",
    icon: Rocket 
  }
];

export default function GtmFrameworkVisualization() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The 4M <span className="text-[#F4C906]">Framework</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A holistic approach to Go-to-Market that ensures every component of your strategy is aligned for maximum impact.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index} 
              whileHover={{ y: -10 }}
              className="relative group bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#F4C906] hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute -top-6 left-6 w-12 h-12 bg-[#F4C906] rounded-xl flex items-center justify-center text-black shadow-lg transform -rotate-6 group-hover:rotate-0 transition-transform">
                <pillar.icon size={24} />
              </div>
              
              <div className="mt-8">
                <div className="text-6xl font-serif text-gray-100 dark:text-white/5 absolute top-4 right-4 group-hover:text-[#F4C906]/10 transition-colors">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-2 relative z-10">{pillar.title}</h3>
                <p className="text-[#F4C906] font-medium mb-4 relative z-10">{pillar.desc}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm relative z-10 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-br from-[#F4C906]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

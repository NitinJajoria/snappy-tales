"use client";

import { motion } from "framer-motion";
import { User, Briefcase, DollarSign, Target, AlertCircle, Zap } from "lucide-react";

export default function IcpDefinitionTool() {
  const fields = [
    { label: "Industry", value: "B2B SaaS", icon: Briefcase },
    { label: "Company Size", value: "50–200 employees", icon: User },
    { label: "Annual Revenue", value: "$5M–$25M", icon: DollarSign },
    { label: "Buyer Role", value: "VP Growth / Head of Marketing", icon: Target },
    { label: "Primary Pain", value: "Pipeline volatility & Unpredictable CAC", icon: AlertCircle },
    { label: "Buying Trigger", value: "Series B Funding Round", icon: Zap },
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Define Your <span className="text-[#F4C906]">ICP</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            Precision targeting is the foundation of efficient growth. We help you narrow your focus to dominate a niche.
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 dark:bg-[#111] rounded-2xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            {/* Left Column: Visual Representation */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:w-1/3 bg-[#F4C906] p-8 flex flex-col items-center justify-center text-black"
            >
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg"
              >
                <User size={64} className="text-[#F4C906]" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Ideal Customer</h3>
              <div className="px-4 py-1 bg-black/10 rounded-full text-sm font-bold uppercase tracking-wider">
                High Intent
              </div>
            </motion.div>
            
            {/* Right Column: Data Points */}
            <div className="md:w-2/3 p-8">
              <div className="grid md:grid-cols-2 gap-6 text-left">
                {fields.map((field, i) => (
                  <motion.div 
                    key={field.label} 
                    className="group"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider font-semibold">
                      <field.icon size={14} />
                      {field.label}
                    </div>
                    <div className="bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-lg p-3 font-medium text-lg group-hover:border-[#F4C906] transition-colors">
                      {field.value}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-8 pt-8 border-t border-gray-200 dark:border-white/10 text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F4C906]/10 flex-shrink-0 flex items-center justify-center text-[#F4C906]">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">The "Why Now"</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      Teams hiring for demand gen, measuring CAC payback, and looking to stabilize revenue across 3+ channels.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

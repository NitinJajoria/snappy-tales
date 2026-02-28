"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Target } from "lucide-react";
import CtaButton from "@/Components/ui/Button";

export default function MetricDrivenHero() {
  return (
    <section className="relative min-h-[90vh] bg-white text-black dark:bg-[#0A0A0A] dark:text-white flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4C906]/10 border border-[#F4C906]/20 text-[#F4C906] text-sm font-bold mb-6">
            <TrendingUp size={16} />
            <span>Demand Generation Engine</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Data-driven growth. <br />
            <span className="text-[#F4C906]">Zero guesswork.</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
            We don't just run ads. We build scientific growth engines that turn strangers into customers and customers into advocates.
          </p>
          <CtaButton className="px-8 py-4">
            Calculate Your Growth Potential
          </CtaButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-black/5 dark:bg-black/50 p-4 rounded-xl border border-black/10 dark:border-white/5">
                <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">Total Revenue</div>
                <div className="text-3xl font-bold text-black dark:text-white">$1.2M <span className="text-green-500 text-sm">▲ 18%</span></div>
              </div>
              <div className="bg-black/5 dark:bg-black/50 p-4 rounded-xl border border-black/10 dark:border-white/5">
                <div className="text-gray-600 dark:text-gray-400 text-sm mb-1">CAC</div>
                <div className="text-3xl font-bold text-black dark:text-white">$45 <span className="text-green-500 text-sm">▼ 12%</span></div>
              </div>
            </div>
            
            <div className="h-48 bg-gradient-to-t from-[#F4C906]/10 to-transparent rounded-xl border-b border-[#F4C906]/20 relative">
               <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                 <path d="M0,150 C50,150 100,100 150,120 S250,50 350,80 S450,0 550,20 V200 H0 Z" fill="url(#grad)" opacity="0.2" />
                 <path d="M0,150 C50,150 100,100 150,120 S250,50 350,80 S450,0 550,20" fill="none" stroke="#F4C906" strokeWidth="3" />
                 <defs>
                   <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                     <stop offset="0%" stopColor="#F4C906" stopOpacity="0.5" />
                     <stop offset="100%" stopColor="#F4C906" stopOpacity="0" />
                   </linearGradient>
                 </defs>
               </svg>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 right-4 bg-white dark:bg-[#1a1a1a] p-4 rounded-lg border border-black/10 dark:border-white/10 shadow-xl max-w-[150px]"
            >
              <div className="flex items-center gap-2 mb-1">
                <Target className="text-[#F4C906] w-4 h-4" />
                <span className="text-xs text-gray-600 dark:text-gray-400">ROAS</span>
              </div>
              <div className="text-2xl font-bold text-black dark:text-white">18.5x</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

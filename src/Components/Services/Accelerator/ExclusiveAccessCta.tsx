"use client";

import { motion } from "framer-motion";
import CtaButton from "@/Components/ui/Button";
import { ArrowRight, CheckCircle, Timer } from "lucide-react";

export default function ExclusiveAccessCta() {
  return (
    <section className="py-24 bg-[#F4C906] text-black relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-sm border border-black/5 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Content Side */}
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/10 text-xs font-bold uppercase tracking-wider mb-6">
                <Timer size={14} />
                <span>Q3 2024 Cohort Closing Soon</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                Limited <span className="italic font-light">Availability</span>
              </h2>
              
              <p className="text-lg md:text-xl mb-8 font-light opacity-80">
                We maintain a strict ratio of 5 founders per cohort to ensure dedicated, high-touch support from our partners.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Direct Partner Access",
                  "Guaranteed Investor Intros",
                  "Unlimited Pitch Reviews"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-center gap-3 font-medium"
                  >
                    <CheckCircle size={20} className="text-black/60" />
                    {item}
                  </motion.li>
                ))}
              </ul>

              <CtaButton variant="dark" className="px-10 py-4 uppercase tracking-widest text-sm font-bold w-full md:w-auto group">
                <span className="flex items-center justify-center gap-2">
                  Apply for Q3 Cohort
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </CtaButton>
            </div>

            {/* Visual Side - Status Card */}
            <div className="relative hidden md:block">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 3 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-black text-white p-8 rounded-2xl shadow-2xl relative z-10"
              >
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Current Status</div>
                    <div className="text-2xl font-serif text-[#F4C906]">Applications Open</div>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Spots Remaining</span>
                      <span className="font-mono text-[#F4C906]">2 / 5</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-[#F4C906]" />
                    </div>
                  </div>

                  <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                    <div className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Next Deadline</div>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold">12</span>
                      <span className="mb-1 text-gray-400">Days</span>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative Elements behind card */}
              <div className="absolute top-10 -right-5 w-full h-full bg-black/5 rounded-2xl -z-10 rotate-6" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-3xl" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

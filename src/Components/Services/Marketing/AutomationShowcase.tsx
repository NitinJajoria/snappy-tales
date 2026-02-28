"use client";

import { motion } from "framer-motion";
import { UserPlus, Filter, Mail, MessageSquare, DollarSign, ArrowRight, Zap } from "lucide-react";

export default function AutomationShowcase() {
  const steps = [
    { icon: UserPlus, label: "Lead Capture", desc: "Form fills, Webinars, Lead Magnets" },
    { icon: Filter, label: "Enrichment", desc: "Clearbit/Apollo Data Append" },
    { icon: Mail, label: "Nurture", desc: "Behavior-Based Email Flows" },
    { icon: MessageSquare, label: "Qualification", desc: "Scoring & Intent Signals" },
    { icon: DollarSign, label: "Sales Handoff", desc: "CRM Sync & Slack Alert" }
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#050505] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Growth on <span className="text-[#F4C906]">Autopilot</span></h2>
        <p className="text-gray-600 dark:text-gray-400 mb-20 max-w-2xl mx-auto text-lg">
            Set once, compound forever. We build the infrastructure that nurtures leads while you sleep.
        </p>

        <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute top-12 left-0 w-full h-1 bg-gray-200 dark:bg-white/10 hidden md:block" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {steps.map((step, index) => (
                    <div key={index} className="relative group">
                        {/* Connector Arrow (Mobile only) */}
                        {index < steps.length - 1 && (
                             <div className="md:hidden flex justify-center my-4">
                                <ArrowRight className="text-gray-300" />
                             </div>
                        )}

                        {/* Node */}
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-24 h-24 rounded-2xl bg-white dark:bg-[#111] border-2 border-gray-100 dark:border-white/10 shadow-xl flex items-center justify-center mb-6 group-hover:border-[#F4C906] group-hover:scale-110 transition-all duration-300">
                                <step.icon size={32} className="text-gray-400 group-hover:text-[#F4C906] transition-colors" />
                                {index === 0 && (
                                    <div className="absolute -top-3 -right-3 bg-[#F4C906] text-black text-[10px] font-bold px-2 py-1 rounded-full animate-bounce">
                                        START
                                    </div>
                                )}
                            </div>
                            <h3 className="font-bold text-lg mb-2">{step.label}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 px-2">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Automation Badge */}
            <div className="mt-16 inline-flex items-center gap-2 bg-[#F4C906]/10 text-[#F4C906] px-6 py-3 rounded-full border border-[#F4C906]/20 font-bold">
                <Zap size={20} fill="currentColor" />
                <span>24/7 Always-On Infrastructure</span>
            </div>
        </div>
      </div>
    </section>
  );
}

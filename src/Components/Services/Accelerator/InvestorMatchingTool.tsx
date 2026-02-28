"use client";

import { motion } from "framer-motion";
import { Filter, Search, ArrowRight } from "lucide-react";

const filters = [
  { label: "Stage", value: "Seed" },
  { label: "Check Size", value: "$500K–$2M" },
  { label: "Vertical", value: "Fintech" },
  { label: "Region", value: "North America" },
];

const matches = [
  { name: "Atlas Fund", focus: "B2B SaaS, Fintech", match: "98%" },
  { name: "NorthBridge", focus: "Go-to-market heavy teams", match: "95%" },
  { name: "SignalWorks", focus: "Developer tools", match: "92%" },
];

export default function InvestorMatchingTool() {
  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <h2 className="text-4xl font-serif mb-6">Investor <span className="text-[#F4C906]">Match</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Stop spraying and praying. Our proprietary database matches you with investors actively deploying capital in your sector.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F4C906]" />
                <span className="text-gray-300">Thesis-aligned matching</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F4C906]" />
                <span className="text-gray-300">Active check writers only</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#F4C906]" />
                <span className="text-gray-300">Direct partner access</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2 w-full"
          >
            <div className="bg-[#111] p-6 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F4C906] to-transparent" />
              
              {/* Fake UI Header */}
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Filter size={16} />
                  <span className="text-sm font-mono">Filters Active</span>
                </div>
                <div className="bg-[#F4C906]/10 text-[#F4C906] px-3 py-1 rounded text-xs font-bold">3 Matches Found</div>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {filters.map((filter) => (
                  <div key={filter.label} className="bg-[#0A0A0A] border border-white/5 rounded-lg p-3">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">{filter.label}</div>
                    <div className="text-white text-sm font-semibold">{filter.value}</div>
                  </div>
                ))}
              </div>

              {/* Results */}
              <div className="space-y-3">
                {matches.map((match, i) => (
                  <motion.div 
                    key={match.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    className="flex items-center justify-between bg-[#0A0A0A] border border-white/5 rounded-lg p-4 hover:border-[#F4C906]/30 transition-colors group cursor-pointer"
                  >
                    <div>
                      <div className="text-white font-semibold group-hover:text-[#F4C906] transition-colors">{match.name}</div>
                      <div className="text-gray-500 text-xs">{match.focus}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-green-500 font-mono text-sm">{match.match}</div>
                      <ArrowRight size={16} className="text-gray-600 group-hover:text-white transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

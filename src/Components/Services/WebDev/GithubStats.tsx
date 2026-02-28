"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Test Coverage", value: "94%", color: "#F4C906" },
  { label: "Deploy Frequency", value: "2.4x", sub: "daily avg", color: "#4ADE80" },
  { label: "Bug Resolution", value: "< 4h", color: "#60A5FA" },
  { label: "Uptime SLA", value: "99.9%", color: "#F472B6" }
];

export default function GithubStats() {
  return (
    <section className="py-20 bg-white text-black dark:bg-[#0A0A0A] dark:text-white border-y border-black/10 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-black/5 dark:bg-[#111] rounded-2xl border border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/10 transition-colors"
            >
              <div 
                className="text-4xl md:text-5xl font-bold mb-2" 
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-gray-700 dark:text-gray-400 font-medium uppercase tracking-wide text-sm">
                {stat.label}
              </div>
              {stat.sub && <div className="text-xs text-gray-500 dark:text-gray-600 mt-1">{stat.sub}</div>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

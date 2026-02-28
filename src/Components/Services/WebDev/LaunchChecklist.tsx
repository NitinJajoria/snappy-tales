"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const checklistItems = [
  "Performance Audit (Lighthouse 90+)",
  "SEO Meta Tags & Sitemap",
  "Accessibility Compliance (WCAG 2.1)",
  "Cross-Browser Testing",
  "Mobile Responsiveness Check",
  "Security Headers & SSL",
  "Analytics Integration",
  "Error Monitoring Setup",
  "Backup & Recovery Plan",
  "Documentation Handover"
];

export default function LaunchChecklist() {
  return (
    <section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The <span className="text-[#F4C906]">Launch</span> Checklist</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
            We don't just push to production and pray. Every launch goes through a rigorous 50-point inspection to ensure stability, security, and speed.
          </p>
          <div className="p-6 bg-black/5 dark:bg-[#111] rounded-xl border-l-4 border-[#F4C906]">
            <p className="text-gray-700 dark:text-gray-300 italic">
              "Shipping is easy. Shipping with confidence is hard. We make it standard."
            </p>
          </div>
        </div>

        <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {checklistItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            className="flex items-center gap-3 p-4 bg-black/5 dark:bg-white/5 rounded-lg border border-black/10 dark:border-white/5 hover:border-[#F4C906]/30 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-[#F4C906] flex items-center justify-center text-black shrink-0">
                <Check size={14} strokeWidth={3} />
              </div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

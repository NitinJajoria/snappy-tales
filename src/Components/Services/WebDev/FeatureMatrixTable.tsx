"use client";

import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { name: "Development Timeline", mvp: "2-4 Weeks", full: "2-3 Months", enterprise: "3-6+ Months" },
  { name: "Team Size", mvp: "2 Devs", full: "3-5 Devs", enterprise: "Full Squad" },
  { name: "Custom Design", mvp: "Template-based", full: "Custom UI/UX", enterprise: "Design System" },
  { name: "SEO Optimization", mvp: true, full: true, enterprise: true },
  { name: "Analytics Integration", mvp: "Basic", full: "Advanced", enterprise: "Custom Warehouse" },
  { name: "Support & Maintenance", mvp: "30 Days", full: "3 Months", enterprise: "Dedicated SLA" },
  { name: "Scalability", mvp: "10k Users", full: "100k Users", enterprise: "Unlimited" },
];

export default function FeatureMatrixTable() {
  return (
    <section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose Your <span className="text-[#F4C906]">Path</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From rapid MVPs to enterprise-grade platforms, we scale our engagement model to fit your growth stage.
          </p>
        </div>

        <div className="overflow-x-auto hide-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10">
                <th className="p-6 text-xl font-bold text-gray-600 dark:text-gray-400">Features</th>
                <th className="p-6 text-xl font-bold text-center w-1/4">MVP Build</th>
                <th className="p-6 text-xl font-bold text-center w-1/4 bg-[#F4C906]/10 text-[#F4C906] rounded-t-xl">Full Product</th>
                <th className="p-6 text-xl font-bold text-center w-1/4">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <motion.tr 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-black/10 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                >
                  <td className="p-6 font-medium text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white">{feature.name}</td>
                  
                  {/* MVP Column */}
                  <td className="p-6 text-center text-gray-600 dark:text-gray-400">
                    {typeof feature.mvp === "boolean" ? (
                      feature.mvp ? <Check className="mx-auto text-green-500" /> : <X className="mx-auto text-red-500/50" />
                    ) : (
                      feature.mvp
                    )}
                  </td>

                  {/* Full Build Column (Highlighted) */}
                  <td className="p-6 text-center bg-[#F4C906]/5 border-x border-[#F4C906]/10 font-semibold text-black dark:text-white group-hover:bg-[#F4C906]/10 transition-colors">
                    {typeof feature.full === "boolean" ? (
                      feature.full ? <Check className="mx-auto text-[#F4C906]" /> : <X className="mx-auto text-red-500/50" />
                    ) : (
                      feature.full
                    )}
                  </td>

                  {/* Enterprise Column */}
                  <td className="p-6 text-center text-gray-600 dark:text-gray-400">
                    {typeof feature.enterprise === "boolean" ? (
                      feature.enterprise ? <Check className="mx-auto text-green-500" /> : <X className="mx-auto text-red-500/50" />
                    ) : (
                      feature.enterprise
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-500 text-sm">
            Need a custom solution? <a href="/contact" className="text-[#F4C906] underline hover:text-black dark:hover:text-white transition-colors">Let's talk about your specific requirements.</a>
          </p>
        </div>
      </div>
    </section>
  );
}

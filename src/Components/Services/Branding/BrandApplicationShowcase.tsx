"use client";

import { motion } from "framer-motion";
import { Globe, Smartphone, Printer, Share2, Package, Store, ArrowUpRight } from "lucide-react";

export default function BrandApplicationShowcase() {
  const applications = [
    {
      title: "Web Experience",
      icon: <Globe className="w-12 h-12" />,
      description: "Responsive websites and web applications that scale.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Mobile Apps",
      icon: <Smartphone className="w-12 h-12" />,
      description: "Native and cross-platform mobile experiences.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Print Media",
      icon: <Printer className="w-12 h-12" />,
      description: "Business cards, brochures, and large format print.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Social Media",
      icon: <Share2 className="w-12 h-12" />,
      description: "Engaging content for all major social platforms.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Packaging",
      icon: <Package className="w-12 h-12" />,
      description: "Product packaging that stands out on the shelf.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      title: "Physical Spaces",
      icon: <Store className="w-12 h-12" />,
      description: "Environmental design and signage for retail/office.",
      gradient: "from-indigo-500 to-violet-500"
    }
  ];

  return (
    <section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Brand in <span className="text-[#F4C906]">Action</span>
          </motion.h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Your brand identity should be consistent and impactful across every touchpoint. We ensure your message resonates everywhere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative h-80 rounded-2xl overflow-hidden bg-gray-50 dark:bg-[#111] border border-black/5 dark:border-white/5 cursor-pointer"
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-white dark:bg-black/40 rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-300 text-black dark:text-white">
                    {app.icon}
                  </div>
                  <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 -translate-y-2 group-hover:translate-y-0 transition-all duration-300 text-gray-400" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-[#F4C906] transition-colors">
                    {app.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {app.description}
                  </p>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-gray-200 to-transparent dark:from-white/5 dark:to-transparent rounded-full opacity-20 group-hover:scale-150 transition-transform duration-700 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const technologies = [
  { name: "Next.js", category: "Frontend", description: "React framework for production-grade applications." },
  { name: "React Native", category: "Mobile", description: "Native mobile apps using React." },
  { name: "Node.js", category: "Backend", description: "JavaScript runtime for scalable server-side code." },
  { name: "PostgreSQL", category: "Database", description: "Powerful, open source object-relational database." },
  { name: "AWS", category: "Infrastructure", description: "Reliable, scalable, and inexpensive cloud computing." },
  { name: "TypeScript", category: "Language", description: "Typed superset of JavaScript that compiles to plain JavaScript." },
  { name: "Tailwind CSS", category: "Styling", description: "Utility-first CSS framework for rapid UI development." },
  { name: "GraphQL", category: "API", description: "Query language for APIs and runtime for fulfilling those queries." },
  { name: "Docker", category: "DevOps", description: "Platform for developing, shipping, and running applications." },
  { name: "Redis", category: "Cache", description: "In-memory data structure store, used as a database, cache, and message broker." },
];

export default function TechStackShowcase() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  return (
    <section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our <span className="text-[#F4C906]">Tech Stack</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We choose technologies that offer the best balance of performance, scalability, and developer experience.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="relative group p-6 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#F4C906]/50 transition-all duration-300 cursor-pointer overflow-hidden"
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
              whileHover={{ y: -5 }}
            >
              <div className="flex flex-col items-center justify-center h-full gap-4 z-10 relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-colors duration-300 ${hoveredTech === tech.name ? 'bg-[#F4C906] text-black' : 'bg-black/10 text-black dark:bg-white/10 dark:text-white'}`}>
                  {tech.name.substring(0, 2)}
                </div>
                <h3 className={`font-semibold transition-colors duration-300 ${hoveredTech === tech.name ? 'text-[#F4C906]' : 'text-black dark:text-white'}`}>
                  {tech.name}
                </h3>
              </div>

              {/* Hover Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredTech === tech.name ? 1 : 0 }}
                className="absolute inset-0 bg-white/95 dark:bg-[#0A0A0A]/95 p-4 flex flex-col justify-center items-center text-center z-20"
              >
                <span className="text-[#F4C906] text-xs font-bold uppercase tracking-wider mb-2">{tech.category}</span>
                <p className="text-sm text-gray-700 dark:text-gray-300">{tech.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

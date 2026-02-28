"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Code2, Database, Smartphone, Cloud, ShieldCheck } from "lucide-react";

const sections = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: <Code2 className="w-6 h-6" />,
    content: "We build pixel-perfect, responsive interfaces using modern frameworks like React and Next.js. Our focus is on performance, accessibility, and smooth interactions that delight users.",
    tools: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"]
  },
  {
    id: "backend",
    title: "Backend & API",
    icon: <Database className="w-6 h-6" />,
    content: "Robust, scalable server-side architectures designed to handle high traffic and complex data relationships. We prioritize security and data integrity in every API we build.",
    tools: ["Node.js", "Python", "PostgreSQL", "GraphQL", "Redis"]
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: <Smartphone className="w-6 h-6" />,
    content: "Native-quality mobile experiences for iOS and Android using React Native. Write once, deploy everywhere without compromising on performance or native feel.",
    tools: ["React Native", "Expo", "Swift", "Kotlin", "Firebase"]
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: <Cloud className="w-6 h-6" />,
    content: "Automated CI/CD pipelines and cloud infrastructure setup ensuring zero-downtime deployments and effortless scaling as your user base grows.",
    tools: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Terraform"]
  },
  {
    id: "security",
    title: "Security & Testing",
    icon: <ShieldCheck className="w-6 h-6" />,
    content: "Comprehensive testing strategies including unit, integration, and end-to-end tests. We bake security best practices into the development lifecycle from day one.",
    tools: ["Jest", "Cypress", "OWASP", "Snyk", "SonarQube"]
  }
];

export default function TechnologyDeepDive() {
  const [openSection, setOpenSection] = useState<string | null>("frontend");

  return (
    <section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-start">
        
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Engineering <span className="text-[#F4C906]">Deep Dive</span></h2>
          <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">
            We don't hide our methods. Explore the tools and philosophies that power our engineering excellence.
          </p>
          
          <div className="space-y-4">
            {sections.map((section) => (
              <div 
                key={section.id}
                className={`border rounded-xl transition-all duration-300 overflow-hidden ${
                  openSection === section.id 
                    ? "border-[#F4C906] bg-[#F4C906]/5" 
                    : "border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30 bg-black/5 dark:bg-[#111]"
                }`}
              >
                <button
                  onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${openSection === section.id ? "bg-[#F4C906] text-black" : "bg-black/10 dark:bg-white/10 text-gray-600 dark:text-gray-400"}`}>
                      {section.icon}
                    </div>
                    <span className={`text-xl font-bold ${openSection === section.id ? "text-black dark:text-white" : "text-gray-700 dark:text-gray-300"}`}>
                      {section.title}
                    </span>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform duration-300 ${openSection === section.id ? "rotate-180 text-[#F4C906]" : "text-gray-500 dark:text-gray-500"}`} 
                  />
                </button>
                
                <AnimatePresence>
                  {openSection === section.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pt-0 border-t border-black/10 dark:border-white/5">
                        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed pt-4">
                          {section.content}
                        </p>
                        <div>
                          <h4 className="text-sm font-bold text-[#F4C906] uppercase tracking-wider mb-3">Core Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {section.tools.map((tool, i) => (
                              <span key={i} className="px-3 py-1 bg-black/5 dark:bg-black border border-black/10 dark:border-white/10 rounded-full text-xs text-gray-700 dark:text-gray-300">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block h-[600px] bg-black/5 dark:bg-[#111] rounded-2xl border border-black/10 dark:border-white/10 p-8 overflow-hidden">
           <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#F4C906] blur-[120px] opacity-20 rounded-full" />
           
           <AnimatePresence mode="wait">
             <motion.div
               key={openSection}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 0.4 }}
               className="relative z-10 h-full flex flex-col justify-center items-center text-center"
             >
               {openSection ? (
                 <>
                  <div className="w-24 h-24 rounded-2xl bg-[#F4C906] flex items-center justify-center text-black mb-8 shadow-[0_0_30px_rgba(244,201,6,0.3)]">
                    {sections.find(s => s.id === openSection)?.icon}
                  </div>
                   <h3 className="text-3xl font-bold mb-4">{sections.find(s => s.id === openSection)?.title}</h3>
                   <div className="grid grid-cols-2 gap-4 w-full max-w-sm mt-8">
                      {sections.find(s => s.id === openSection)?.tools.map((tool, i) => (
                        <div key={i} className="bg-black/5 dark:bg-black/50 border border-black/10 dark:border-white/10 p-4 rounded-lg backdrop-blur-sm">
                          <span className="text-gray-700 dark:text-gray-300 font-mono text-sm">{tool}</span>
                        </div>
                      ))}
                   </div>
                 </>
               ) : (
                <div className="text-gray-500">Select a capability to view the stack</div>
               )}
             </motion.div>
           </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

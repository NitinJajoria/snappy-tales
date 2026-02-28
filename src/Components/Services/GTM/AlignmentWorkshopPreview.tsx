"use client";

import { motion } from "framer-motion";
import { Search, Map, Crosshair, BarChart2, Calendar } from "lucide-react";

const days = [
  { 
    day: "Day 1", 
    title: "Discovery", 
    icon: Search, 
    desc: "Stakeholder interviews, data audit, and competitive analysis.",
    deliverable: "Current State Assessment"
  },
  { 
    day: "Day 2", 
    title: "Strategy", 
    icon: Map, 
    desc: "Defining the core value proposition and market positioning.",
    deliverable: "Positioning Statement"
  },
  { 
    day: "Day 3", 
    title: "Tactics", 
    icon: Crosshair, 
    desc: "Channel selection, campaign ideation, and resource planning.",
    deliverable: "Channel Mix & Budget"
  },
  { 
    day: "Day 4", 
    title: "Metrics", 
    icon: BarChart2, 
    desc: "Setting KPIs, setting up dashboards, and defining success.",
    deliverable: "Measurement Framework"
  },
  { 
    day: "Day 5", 
    title: "Roadmap", 
    icon: Calendar, 
    desc: "Building the 90-day execution plan and assigning owners.",
    deliverable: "Execution Timeline"
  }
];

export default function AlignmentWorkshopPreview() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Alignment <span className="text-[#F4C906]">Sprint</span></h2>
          <p className="text-gray-600 dark:text-gray-400">Five days to clarity. A structured workshop to align your entire team.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
           {days.map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="bg-white dark:bg-[#0A0A0A] p-6 rounded-xl border border-gray-200 dark:border-white/5 hover:border-[#F4C906] hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
             >
               <div className="mb-4 flex items-center justify-between">
                 <span className="text-xs font-bold uppercase tracking-wider text-[#F4C906]">{item.day}</span>
                 <item.icon size={20} className="text-gray-400 group-hover:text-[#F4C906] transition-colors" />
               </div>
               
               <h3 className="text-xl font-bold mb-2">{item.title}</h3>
               <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                 {item.desc}
               </p>
               
               <div className="pt-4 border-t border-gray-100 dark:border-white/5 mt-auto">
                 <div className="text-xs text-gray-500 mb-1">Deliverable</div>
                 <div className="text-sm font-semibold">{item.deliverable}</div>
               </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const cases = [
  {
    name: "TechFlow",
    metric: "+300% Brand Recognition",
    before: "/images/portfolio/safetyonline.png",
    after: "/images/portfolio/capitalhub.png"
  },
  {
    name: "GreenLife",
    metric: "2x Conversion Rate",
    before: "/images/portfolio/parenting-plus.png",
    after: "/images/portfolio/ai-startup.png"
  }
];

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeCase, setActiveCase] = useState(0);

  return (
    <section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Transformation <span className="text-[#F4C906]">Stories</span></h2>
        
        <div className="relative max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 select-none">
          <img 
            src={cases[activeCase].after} 
            alt="After" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-[#F4C906] text-black font-bold px-4 py-1 rounded-full z-10">AFTER</div>

          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            <img 
              src={cases[activeCase].before} 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover max-w-none"
              style={{ width: "100vw", maxWidth: "1024px" }}
            />
          <div className="absolute top-4 left-4 bg-black/50 text-white font-bold px-4 py-1 rounded-full backdrop-blur-sm">BEFORE</div>
          </div>

          <div 
            className="absolute top-0 bottom-0 w-1 bg-black/40 dark:bg-white cursor-ew-resize flex items-center justify-center z-20"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-8 h-8 bg-white dark:bg-white rounded-full shadow-lg flex items-center justify-center">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-3 bg-black/50" />
                <div className="w-0.5 h-3 bg-black/50" />
              </div>
            </div>
          </div>
          
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPosition} 
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          />
        </div>

        <div className="text-center mt-8">
          <h3 className="text-2xl font-bold mb-2">{cases[activeCase].name}</h3>
          <p className="text-[#F4C906] font-mono text-lg">{cases[activeCase].metric}</p>
        </div>

        <div className="flex justify-center gap-4 mt-8">
          {cases.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveCase(i)}
              className={`w-3 h-3 rounded-full transition-colors ${activeCase === i ? "bg-[#F4C906]" : "bg-black/20 dark:bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

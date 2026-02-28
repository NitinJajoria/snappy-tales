"use client";

import { PieChart, Search, Share2, Users, Mail, MessageCircle, BarChart3 } from "lucide-react";

export default function ChannelMixStrategy() {
  const mix = [
    { label: "SEO", value: 28, icon: Search, color: "bg-blue-500" },
    { label: "Paid Search", value: 22, icon: MousePointerClick, color: "bg-green-500" },
    { label: "Social", value: 18, icon: Share2, color: "bg-pink-500" },
    { label: "Partnerships", value: 14, icon: Users, color: "bg-purple-500" },
    { label: "Email", value: 10, icon: Mail, color: "bg-yellow-500" },
    { label: "Referral", value: 8, icon: MessageCircle, color: "bg-orange-500" },
  ];

  // Calculate conic gradient for the chart
  let currentRotation = 0;
  const gradientSegments = mix.map((item) => {
    const start = currentRotation;
    const end = currentRotation + (item.value / 100) * 360;
    currentRotation = end;
    // Map tailwind colors to hex for gradient (simplified approximation)
    const colorMap: {[key: string]: string} = {
        "bg-blue-500": "#3B82F6",
        "bg-green-500": "#22C55E",
        "bg-pink-500": "#EC4899",
        "bg-purple-500": "#A855F7",
        "bg-yellow-500": "#F4C906", // Using brand yellow
        "bg-orange-500": "#F97316"
    };
    return `${colorMap[item.color]} ${start}deg ${end}deg`;
  }).join(", ");

  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
       <div className="container mx-auto px-4 text-center">
         <h2 className="text-4xl font-bold mb-8">Optimal <span className="text-[#F4C906]">Channel Mix</span></h2>
         <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-16 text-lg">
           We don't put all your eggs in one basket. We design a diversified portfolio of acquisition channels tailored to your unit economics.
         </p>
         
         <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
           {/* Chart */}
           <div className="relative w-80 h-80 flex-shrink-0">
             <div 
                className="w-full h-full rounded-full relative"
                style={{ background: `conic-gradient(${gradientSegments})` }}
             >
                <div className="absolute inset-4 bg-white dark:bg-[#0A0A0A] rounded-full flex flex-col items-center justify-center z-10 shadow-inner">
                    <div className="text-4xl font-black">100%</div>
                    <div className="text-sm text-gray-500 uppercase tracking-widest font-bold">Growth</div>
                </div>
             </div>
             {/* Decorative outer ring */}
             <div className="absolute -inset-4 border-2 border-gray-100 dark:border-white/5 rounded-full -z-10 animate-[spin_10s_linear_infinite]" />
           </div>

           {/* Legend Grid */}
           <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
             {mix.map((channel) => (
               <div key={channel.label} className="flex items-center gap-4 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/5 rounded-xl p-5 hover:border-[#F4C906] transition-colors duration-300 group">
                 <div className={`w-12 h-12 rounded-lg ${channel.color.replace('bg-', 'bg-opacity-10 text-')} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <channel.icon size={24} className={channel.color.replace('bg-', 'text-')} />
                 </div>
                 <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-lg">{channel.label}</span>
                        <span className="font-bold text-xl">{channel.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full ${channel.color}`} style={{ width: `${channel.value}%` }} />
                    </div>
                 </div>
               </div>
             ))}
           </div>
         </div>
       </div>
    </section>
  );
}

import { MousePointerClick } from "lucide-react";

"use client";

import { Radar, Target, TrendingUp, Search } from "lucide-react";

export default function CompetitiveIntelligence() {
  const metrics = [
    { label: "Traffic Sources", val: 85, color: "bg-blue-500" },
    { label: "Keyword Gap", val: 65, color: "bg-purple-500" },
    { label: "Ad Creatives", val: 90, color: "bg-[#F4C906]" },
    { label: "Backlinks", val: 45, color: "bg-green-500" },
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300 overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05]" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-6">Know the <span className="text-[#F4C906]">Arena</span></h2>
        <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto text-lg">
            We don't guess what works. We analyze your competitors' traffic, keywords, and ads to uncover their playbook—then we beat it.
        </p>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            {/* Radar Visual */}
            <div className="relative w-96 h-96 flex-shrink-0 bg-gray-50 dark:bg-[#111] rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center shadow-2xl">
                <div className="absolute inset-0 rounded-full border-[1px] border-black/5 dark:border-white/5 m-12" />
                <div className="absolute inset-0 rounded-full border-[1px] border-black/5 dark:border-white/5 m-24" />
                <div className="absolute inset-0 rounded-full border-[1px] border-black/5 dark:border-white/5 m-36" />
                
                {/* Scanner Line */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-[#F4C906]/10 to-transparent animate-[spin_4s_linear_infinite]" />

                {/* Center */}
                <div className="w-20 h-20 bg-[#F4C906] rounded-full flex items-center justify-center text-black font-bold z-10 shadow-lg">
                    YOU
                </div>

                {/* Competitor Dots */}
                <div className="absolute top-10 right-20 w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                <div className="absolute bottom-20 left-10 w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)] delay-75" />
                <div className="absolute bottom-10 right-32 w-5 h-5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)] delay-150" />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full text-left">
                <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:border-[#F4C906] transition-colors group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-lg group-hover:scale-110 transition-transform">
                            <Target size={24} />
                        </div>
                        <h3 className="font-bold text-lg">Traffic Spy</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Identify top referral sources and high-converting landing pages.</p>
                </div>

                <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:border-[#F4C906] transition-colors group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/20 text-purple-600 rounded-lg group-hover:scale-110 transition-transform">
                            <Search size={24} />
                        </div>
                        <h3 className="font-bold text-lg">Keyword Gap</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Find high-volume keywords your competitors are missing.</p>
                </div>

                <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:border-[#F4C906] transition-colors group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 rounded-lg group-hover:scale-110 transition-transform">
                            <Radar size={24} />
                        </div>
                        <h3 className="font-bold text-lg">Ad Library</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Deconstruct winning creatives and copy angles instantly.</p>
                </div>

                <div className="bg-white dark:bg-[#111] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm hover:border-[#F4C906] transition-colors group">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-lg group-hover:scale-110 transition-transform">
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="font-bold text-lg">Market Share</h3>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Track your SOV (Share of Voice) growth month over month.</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}

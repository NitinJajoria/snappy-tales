"use client";

import { motion } from "framer-motion";
import { Video, FileText, Mail, Share2, Youtube, Linkedin, Instagram, Twitter } from "lucide-react";

export default function ContentEngineBreakdown() {
  return (
    <section className="py-24 bg-white dark:bg-[#111] text-black dark:text-white transition-colors duration-300 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">The Content <span className="text-[#F4C906]">Multiplier</span></h2>
        <p className="text-gray-600 dark:text-gray-400 mb-20 max-w-2xl mx-auto text-lg">
            We turn one pillar piece into a month's worth of assets. Maximize ROI on every minute of recording.
        </p>
        
        <div className="relative max-w-5xl mx-auto">
            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" style={{ top: '60px' }}>
                {/* Pillar to Derivatives */}
                <path d="M512 60 V 160" stroke="#333" strokeWidth="2" fill="none" className="dark:stroke-white/20" />
                <path d="M512 160 H 250 V 200" stroke="#333" strokeWidth="2" fill="none" className="dark:stroke-white/20" />
                <path d="M512 160 H 774 V 200" stroke="#333" strokeWidth="2" fill="none" className="dark:stroke-white/20" />
                <path d="M512 160 V 200" stroke="#333" strokeWidth="2" fill="none" className="dark:stroke-white/20" />
            </svg>

            {/* Level 1: Pillar */}
            <div className="flex justify-center mb-24 relative z-10">
                <div className="bg-[#F4C906] text-black p-6 rounded-2xl font-bold w-64 shadow-[0_0_30px_rgba(244,201,6,0.3)] transform hover:scale-105 transition-transform duration-300 flex flex-col items-center gap-3">
                    <Video size={32} />
                    <div className="text-xl">1 Pillar Piece</div>
                    <div className="text-xs opacity-80 font-medium bg-black/10 px-2 py-1 rounded-full">Webinar / Podcast</div>
                </div>
            </div>

            {/* Level 2: Derivatives */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 relative z-10">
                <div className="bg-white dark:bg-[#1a1a1a] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-lg flex flex-col items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center">
                        <FileText size={24} />
                    </div>
                    <h3 className="font-bold text-lg">Long-Form</h3>
                    <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                        <li>2 Blog Posts</li>
                        <li>1 Case Study</li>
                        <li>1 Newsletter Issue</li>
                    </ul>
                </div>

                <div className="bg-white dark:bg-[#1a1a1a] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-lg flex flex-col items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center">
                        <Video size={24} />
                    </div>
                    <h3 className="font-bold text-lg">Short-Form</h3>
                    <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                        <li>5 TikToks / Reels</li>
                        <li>3 YouTube Shorts</li>
                        <li>2 LinkedIn Videos</li>
                    </ul>
                </div>

                <div className="bg-white dark:bg-[#1a1a1a] p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-lg flex flex-col items-center gap-4">
                    <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-full flex items-center justify-center">
                        <Share2 size={24} />
                    </div>
                    <h3 className="font-bold text-lg">Social Text</h3>
                    <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
                        <li>10 Tweets / Threads</li>
                        <li>5 LinkedIn Posts</li>
                        <li>3 IG Carousels</li>
                    </ul>
                </div>
            </div>

            {/* Level 3: Distribution Icons */}
            <div className="flex flex-wrap justify-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                <Youtube size={32} />
                <Linkedin size={32} />
                <Instagram size={32} />
                <Twitter size={32} />
                <Mail size={32} />
            </div>
        </div>
      </div>
    </section>
  );
}

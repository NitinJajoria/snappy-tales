"use client";

import { motion } from "framer-motion";
import { Search, MousePointerClick, Share2, Mail, FileText, Megaphone, Radio, Users, Heart } from "lucide-react";

const channels = [
  { 
    name: "SEO", 
    desc: "Dominating organic search results.",
    icon: Search,
    details: ["Technical Audits", "Content Strategy", "Backlink Building", "Keyword Dominance"]
  },
  { 
    name: "SEM / PPC", 
    desc: "High-intent paid acquisition.",
    icon: MousePointerClick,
    details: ["Google Ads", "Bing Ads", "Retargeting", "Shopping Campaigns"]
  },
  { 
    name: "Social Media", 
    desc: "Community building & engagement.",
    icon: Share2,
    details: ["Organic Growth", "Community Mgmt", "Viral Content", "Brand Voice"]
  },
  { 
    name: "Email Marketing", 
    desc: "Retention & lifecycle flows.",
    icon: Mail,
    details: ["Drip Campaigns", "Newsletter", "Cart Recovery", "Segmentation"]
  },
  { 
    name: "Content", 
    desc: "Authority-building storytelling.",
    icon: FileText,
    details: ["Blogs & Articles", "Whitepapers", "Video Scripts", "Case Studies"]
  },
  { 
    name: "Paid Social", 
    desc: "Targeted disruptive advertising.",
    icon: Megaphone,
    details: ["Meta Ads", "LinkedIn Ads", "TikTok Ads", "Creative Testing"]
  },
  { 
    name: "PR", 
    desc: "Brand awareness & credibility.",
    icon: Radio,
    details: ["Press Releases", "Media Relations", "Crisis Mgmt", "Thought Leadership"]
  },
  { 
    name: "Influencer", 
    desc: "Leveraging trust at scale.",
    icon: Users,
    details: ["Micro-Influencers", "Brand Ambassadors", "Affiliate Mgmt", "UGC Campaigns"]
  },
  { 
    name: "Community", 
    desc: "Building owned audiences.",
    icon: Heart,
    details: ["Discord/Slack", "Events", "Member Perks", "Advocacy Programs"]
  }
];

export default function ChannelBreakdown() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16">Omnichannel <span className="text-[#F4C906]">Dominance</span></h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {channels.map((channel, index) => (
            <div key={index} className="group perspective h-[320px] cursor-pointer">
              <div className="relative w-full h-full transition-transform duration-700 transform-style-3d group-hover:rotate-y-180">
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl flex flex-col items-center justify-center p-8 shadow-lg dark:shadow-none transition-colors duration-300">
                  <div className="mb-6 p-4 bg-[#F4C906]/10 rounded-full text-[#F4C906]">
                    <channel.icon size={48} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{channel.name}</h3>
                  <div className="mt-4 w-12 h-1 bg-[#F4C906] rounded-full" />
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 backface-hidden bg-[#F4C906] text-black rounded-2xl rotate-y-180 flex flex-col items-center justify-center p-8 text-center shadow-xl">
                  <h3 className="text-xl font-bold mb-2">{channel.name}</h3>
                  <p className="font-medium mb-6 opacity-90">{channel.desc}</p>
                  <ul className="text-sm space-y-2 text-left w-full pl-4">
                    {channel.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 font-semibold">
                        <div className="w-1.5 h-1.5 bg-black rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import useEmblaCarousel from "embla-carousel-react";

const cases = [
  { title: "SaaS Scale-up", result: "300% ARR Growth", tactic: "Content + Paid LinkedIn" },
  { title: "E-com Brand", result: "4.5x ROAS", tactic: "TikTok Ads + Email" },
  { title: "FinTech App", result: "50k New Users", tactic: "Influencer Campaign" }
];

export default function CampaignCaseStudies() {
  const [emblaRef] = useEmblaCarousel({ align: "start", loop: true });

  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl font-bold">Campaign <span className="text-[#F4C906]">Wins</span></h2>
      </div>
      
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-8 px-4">
          {cases.map((c, i) => (
            <div key={i} className="flex-[0_0_80%] md:flex-[0_0_40%] min-w-0">
              <div className="bg-white dark:bg-[#111] p-8 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#F4C906] transition-colors h-full shadow-lg dark:shadow-none">
                <div className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">{c.tactic}</div>
                <h3 className="text-2xl font-bold mb-4">{c.title}</h3>
                <div className="text-4xl font-bold text-[#F4C906]">{c.result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

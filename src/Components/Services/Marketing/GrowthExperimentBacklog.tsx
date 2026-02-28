"use client";

export default function GrowthExperimentBacklog() {
  const columns = [
    {
      name: "Ideas",
      items: ["UGC landing page test", "Influencer bundle offer", "Checkout trust badges"],
    },
    {
      name: "Testing",
      items: ["Homepage hero swap", "Email winback series", "Retargeting creative refresh"],
    },
    {
      name: "Winning",
      items: ["Quiz funnel lead magnet", "Pricing anchor test", "Referral double-sided bonus"],
    },
    {
      name: "Scaling",
      items: ["Search intent clusters", "Lookalike expansion", "Onboarding activation push"],
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#050505] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-16">The Growth <span className="text-[#F4C906]">Lab</span></h2>
        
        <div className="grid md:grid-cols-4 gap-4 text-left">
          {columns.map((column) => (
            <div key={column.name} className="bg-gray-50 dark:bg-[#111] p-4 rounded-xl border border-gray-200 dark:border-white/5 transition-colors duration-300">
              <h3 className="font-bold text-gray-600 dark:text-gray-400 mb-4 uppercase text-xs tracking-wider">{column.name}</h3>
              <div className="space-y-3">
                {column.items.map((item) => (
                  <div key={item} className="bg-white dark:bg-white/5 p-3 rounded-lg text-sm border border-gray-100 dark:border-white/5 shadow-sm dark:shadow-none transition-colors duration-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

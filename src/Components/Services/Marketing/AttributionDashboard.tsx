"use client";

export default function AttributionDashboard() {
  const models = [
    { name: "First Touch", share: 22, topChannel: "SEO", cpa: "$42" },
    { name: "Last Touch", share: 31, topChannel: "Paid Search", cpa: "$58" },
    { name: "Multi-Touch", share: 47, topChannel: "Retargeting", cpa: "$51" },
  ];

  return (
    <section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">True <span className="text-[#F4C906]">Attribution</span></h2>
        <div className="bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl p-8 transition-colors duration-300">
          <div className="grid md:grid-cols-3 gap-6">
            {models.map((model) => (
              <div key={model.name} className="bg-white dark:bg-[#0A0A0A] border border-gray-200 dark:border-white/5 rounded-xl p-6 shadow-sm dark:shadow-none transition-colors duration-300">
                <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wider">{model.name}</div>
                <div className="text-3xl font-bold text-[#F4C906] mt-2">{model.share}%</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm mt-4">Top Channel</div>
                <div className="text-black dark:text-white font-semibold">{model.topChannel}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm mt-4">Blended CPA</div>
                <div className="text-black dark:text-white font-semibold">{model.cpa}</div>
                <div className="mt-6 h-2 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F4C906]" style={{ width: `${model.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

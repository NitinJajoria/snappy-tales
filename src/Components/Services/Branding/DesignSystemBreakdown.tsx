"use client";

import { motion } from "framer-motion";

const steps = [
	{
		title: "Color Palette",
		description: "Defining the emotional spectrum of your brand.",
		image: "/images/portfolio/parenting-plus.png",
		tag: "Warmth + Trust",
	},
	{
		title: "Typography",
		description: "Selecting fonts that speak your language.",
		image: "/images/portfolio/ai-startup.png",
		tag: "Modern + Clear",
	},
	{
		title: "Logo Variations",
		description: "Flexible marks for every context.",
		image: "/images/services/branding-ui-ux.png",
		tag: "Adaptive Marks",
	},
	{
		title: "UI Components",
		description: "Building blocks for consistent interfaces.",
		image: "/images/portfolio/capitalhub.png",
		tag: "Systemized UI",
	},
	{
		title: "Applications",
		description: "Real-world usage across all touchpoints.",
		image: "/images/portfolio/safetyonline.png",
		tag: "Live Touchpoints",
	},
];

export default function DesignSystemBreakdown() {
	return (
		<section className="py-24 bg-white text-black dark:bg-[#111] dark:text-white">
			<div className="container mx-auto px-4">
				<h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
					Anatomy of a <span className="text-[#F4C906]">Brand System</span>
				</h2>

				<div className="space-y-32">
					{steps.map((step, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 50 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12`}
						>
							<div
								className={`flex-1  ${index % 2 === 0 ? "text-start" : "text-end"}`}
							>
								<div className="text-[#F4C906] text-8xl font-bold uppercase tracking-widest mb-4">
									0{index + 1}
								</div>
								<h3 className="text-3xl font-bold mb-4">{step.title}</h3>
								<p className="text-gray-600 dark:text-gray-400 text-lg">
									{step.description}
								</p>
							</div>

							<div className="flex-1 w-full">
								<div className="aspect-video rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-black/5 dark:bg-black/30 relative">
									<img
										src={step.image}
										alt={step.title}
										className="w-full h-full object-cover opacity-80"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
									<div className="absolute bottom-4 left-4 bg-[#F4C906] text-black text-xs font-bold px-3 py-1 rounded-full">
										{step.tag}
									</div>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}

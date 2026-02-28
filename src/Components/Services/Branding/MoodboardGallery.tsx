"use client";

import { motion } from "framer-motion";

const moods = ["Minimal", "Bold", "Elegant", "Playful", "Tech", "Organic"];

const boards = [
	{
		title: "Nimbus",
		mood: "Minimal",
		image: "/images/portfolio/capitalhub.png",
	},
	{ title: "Aurora", mood: "Tech", image: "/images/portfolio/ai-startup.png" },
	{
		title: "Sage",
		mood: "Organic",
		image: "/images/portfolio/parenting-plus.png",
	},
	{ title: "Pulse", mood: "Bold", image: "/images/portfolio/safetyonline.png" },
	{
		title: "Muse",
		mood: "Elegant",
		image: "/images/services/branding-ui-ux.png",
	},
	{
		title: "Bloom",
		mood: "Playful",
		image: "/images/services/marketing-growth.png",
	},
	{ title: "Atlas", mood: "Tech", image: "/images/services/gtm-scaling.png" },
	{
		title: "Lumen",
		mood: "Minimal",
		image: "/images/services/web-app-development.png",
	},
	// add four more boards
	{
		title: "Echo",
		mood: "Playful",
		image: "/images/portfolio/parenting-plus.png",
	},
	{ title: "Nova", mood: "Bold", image: "/images/portfolio/safetyonline.png" },
	{
		title: "Orbit",
		mood: "Elegant",
		image: "/images/services/branding-ui-ux.png",
	},
	{
		title: "Celestial",
		mood: "Minimal",
		image: "/images/services/marketing-growth.png",
	},
];

export default function MoodboardGallery() {
	return (
		<section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white">
			<div className="container mx-auto px-4 text-center mb-16">
				<h2 className="text-4xl font-bold mb-8">
					Inspiration <span className="text-[#F4C906]">Gallery</span>
				</h2>
				<div className="flex flex-wrap justify-center gap-4">
					{moods.map((mood) => (
						<button
							key={mood}
							className="px-6 py-2 rounded-full border border-black/20 dark:border-white/20 hover:bg-[#F4C906] hover:text-black transition-colors"
						>
							{mood}
						</button>
					))}
				</div>

				<div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 auto-rows-[200px]">
					{boards.map((board, i) => (
						<motion.div
							key={i}
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ delay: i * 0.1 }}
							className={`bg-black/5 dark:bg-white/5 rounded-xl overflow-hidden ${i % 3 === 0 ? "row-span-2" : ""}`}
						>
							<div className="w-full h-full relative">
								<img
									src={board.image}
									alt={board.title}
									className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
								<div className="absolute bottom-3 left-3 text-left">
									<div className="text-xs text-[#F4C906] uppercase tracking-wider">
										{board.mood}
									</div>
									<div className="text-sm font-bold">{board.title}</div>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}

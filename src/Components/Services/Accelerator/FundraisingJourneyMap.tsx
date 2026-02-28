"use client";

import { motion } from "framer-motion";
import { Sprout, TrendingUp, Trophy } from "lucide-react";

const stages = [
	{
		title: "Pre-Seed",
		desc: "MVP & First Users",
		icon: Sprout,
		checkpoints: [
			"Problem-Solution Fit",
			"Core Team Assembly",
			"Initial Prototype",
		],
	},
	{
		title: "Seed",
		desc: "Product-Market Fit",
		icon: TrendingUp,
		checkpoints: ["Recurring Revenue", "Scalable Channel", "Customer Love"],
	},
	{
		title: "Series A",
		desc: "Scale & Growth",
		icon: Trophy,
		checkpoints: [
			"Predictable Unit Economics",
			"Management Layer",
			"Market Expansion",
		],
	},
];

export default function FundraisingJourneyMap() {
	return (
		<section className="py-24 bg-[#0A0A0A] text-white overflow-hidden">
			<div className="container mx-auto px-4 text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="text-4xl font-serif mb-16">
						The Fundraising <span className="text-[#F4C906]">Arc</span>
					</h2>
				</motion.div>

				<div className="relative max-w-5xl mx-auto">
					{/* Connecting Line */}
					<div className="absolute top-[60px] left-0 translate-x-[20%] w-[70%] h-0.5 bg-gray-800 hidden md:block">
						<motion.div
							initial={{ scaleX: 0 }}
							whileInView={{ scaleX: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 1.5, ease: "easeInOut" }}
							className="h-full bg-gradient-to-r from-transparent via-[#F4C906] to-transparent origin-left"
						/>
					</div>

					<div className="grid md:grid-cols-3 justify-center gap-8">
						{stages.map((stage, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.3 }}
								className="relative z-10 group"
							>
								<div className="w-32 h-32 mx-auto bg-[#111] border-4 border-[#F4C906] rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(244,201,6,0.2)] group-hover:shadow-[0_0_50px_rgba(244,201,6,0.4)] transition-all duration-500">
									<stage.icon size={48} className="text-[#F4C906]" />
								</div>

								<div className="w-fit mx-auto bg-[#111] p-6 rounded-2xl border border-white/10 hover:border-[#F4C906]/50 transition-colors">
									<h3 className="text-left text-2xl font-serif mb-2">
										{stage.title}
									</h3>
									<div className="text-left text-[#F4C906] text-sm font-bold uppercase tracking-wider mb-6">
										{stage.desc}
									</div>

									<ul className="text-center space-y-3">
										{stage.checkpoints.map((point, idx) => (
											<li
												key={idx}
												className="flex items-center gap-3 text-sm text-gray-400"
											>
												<div className="w-1.5 h-1.5 rounded-full bg-[#F4C906]" />
												{point}
											</li>
										))}
									</ul>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

"use client";

import { motion } from "framer-motion";
import { Eye, Heart, Zap, Quote } from "lucide-react";

const principles = [
	{
		icon: <Eye className="w-8 h-8" />,
		title: "Clarity",
		description:
			"We strip away the noise to reveal the essence of your brand, ensuring your message is understood instantly.",
	},
	{
		icon: <Heart className="w-8 h-8" />,
		title: "Emotion",
		description:
			"Design isn't just about looking good; it's about making people feel something deep and resonant.",
	},
	{
		icon: <Zap className="w-8 h-8" />,
		title: "Impact",
		description:
			"Every pixel serves a purpose: to drive recognition, build trust, and ultimately convert visitors into advocates.",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.3,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.8,
			ease: "easeOut",
		},
	},
};

export default function PhilosophyStatement() {
	return (
		<section className="py-32 bg-gray-50 text-black dark:bg-[#0A0A0A] dark:text-white overflow-hidden">
			<div className="container mx-auto px-4">
				{/* Quote Section */}
				<div className="max-w-5xl mx-auto text-center mb-32 relative">
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 0.05, scale: 1 }}
						transition={{ duration: 1.5 }}
						className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-black dark:text-white pointer-events-none"
					>
						<Quote size={240} />
					</motion.div>

					<motion.h2
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-100px" }}
						transition={{ duration: 0.8 }}
						className="relative z-10 text-4xl md:text-6xl lg:text-7xl font-serif italic font-light leading-tight mb-12"
					>
						&quot;Design is the{" "}
						<span className="text-[#F4C906] not-italic font-bold">
							silent ambassador
						</span>{" "}
						of your brand.&quot;
					</motion.h2>

					<motion.div
						initial={{ width: 0, opacity: 0 }}
						whileInView={{ width: 120, opacity: 1 }}
						viewport={{ once: true }}
						transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
						className="h-1 bg-[#F4C906] mx-auto"
					/>
				</div>

				{/* Principles Grid */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, margin: "-50px" }}
					className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
				>
					{principles.map((p, i) => (
						<motion.div
							key={i}
							variants={itemVariants}
							whileHover={{ y: -8 }}
							className="bg-white dark:bg-[#111] p-10 rounded-2xl border border-black/5 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-500 group relative overflow-hidden"
						>
							{/* Background Gradient Hover */}
							<div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50 dark:to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

							<div className="relative z-10 flex flex-col items-center text-center">
								<div className="w-20 h-20 rounded-full bg-[#F4C906]/10 dark:bg-[#F4C906]/20 flex items-center justify-center mb-8 text-[#F4C906] group-hover:bg-[#F4C906] group-hover:text-black transition-all duration-500 group-hover:scale-110">
									{p.icon}
								</div>

								<h3 className="text-2xl font-bold mb-4 group-hover:text-[#F4C906] transition-colors duration-300">
									{p.title}
								</h3>
								<p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
									{p.description}
								</p>
							</div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
}

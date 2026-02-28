"use client";

import { motion } from "framer-motion";
import { ArrowRight, Target, Compass, BarChart3 } from "lucide-react";
import CtaButton from "@/Components/ui/Button";

export default function StrategicHero() {
	return (
		<section className="relative min-h-[90vh] bg-white dark:bg-[#0A0A0A] text-black dark:text-white flex items-center justify-center overflow-hidden transition-colors duration-300">
			{/* Background Elements */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,201,6,0.08),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(244,201,6,0.05),transparent_70%)]" />
			<div
				className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
				style={{
					backgroundImage: "radial-gradient(#F4C906 1px, transparent 1px)",
					backgroundSize: "40px 40px",
				}}
			/>

			<div className="container mx-auto px-4 text-center z-10">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className="relative"
				>
					<motion.div
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: 0.2, duration: 0.5 }}
						className="inline-flex items-center gap-2 border border-[#F4C906]/30 bg-[#F4C906]/5 backdrop-blur-sm px-6 py-2 rounded-full text-[#F4C906] text-sm font-bold tracking-widest uppercase mb-8"
					>
						<Compass size={16} />
						Strategic Orchestration
					</motion.div>

					<h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight leading-tight">
						Your roadmap from <br />
						<span className="text-gray-400 dark:text-gray-600">
							zero
						</span> to{" "}
						<span className="text-[#F4C906] italic relative inline-block">
							breakout traction.
							<svg
								className="absolute w-full h-3 -bottom-1 left-0 text-[#F4C906] opacity-50"
								viewBox="0 0 100 10"
								preserveAspectRatio="none"
							>
								<path
									d="M0 5 Q 50 10 100 5"
									stroke="currentColor"
									strokeWidth="2"
									fill="none"
								/>
							</svg>
						</span>
					</h1>

					<p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
						We align your{" "}
						<span className="text-black dark:text-white font-semibold">
							market, message, model, and motion
						</span>{" "}
						into a unified force that captures category leadership.
					</p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4 }}
						className="flex flex-col sm:flex-row items-center justify-center gap-4"
					>
						<CtaButton className="px-8 py-4 uppercase tracking-widest text-sm group">
							<span className="flex items-center gap-2">
								Start Your GTM Engine{" "}
								<ArrowRight
									size={20}
									className="group-hover:translate-x-1 transition-transform"
								/>
							</span>
						</CtaButton>
						<CtaButton variant="dark">Explore The Framework</CtaButton>
					</motion.div>
				</motion.div>
			</div>

			{/* Floating Elements Animation */}
			<div className="absolute inset-0 pointer-events-none overflow-hidden">
				<motion.div
					animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
					transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
					className="absolute top-1/4 left-1/4 text-gray-300 dark:text-gray-700"
				>
					<Target size={48} strokeWidth={1} />
				</motion.div>
				<motion.div
					animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
					transition={{
						duration: 7,
						repeat: Infinity,
						ease: "easeInOut",
						delay: 1,
					}}
					className="absolute bottom-1/3 right-1/4 text-gray-300 dark:text-gray-700"
				>
					<BarChart3 size={64} strokeWidth={1} />
				</motion.div>
			</div>
		</section>
	);
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import CtaButton from "@/Components/ui/Button";
import { ArrowRight, TrendingUp, ShieldCheck, Globe } from "lucide-react";
import { useRef } from "react";

export default function PrestigeHero() {
	const targetRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: targetRef,
		offset: ["start start", "end start"],
	});

	const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
	const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

	return (
		<section
			ref={targetRef}
			className="relative min-h-[calc(100dvh-80px)] bg-white text-black dark:bg-[#050505] dark:text-white flex items-center justify-center overflow-hidden"
		>
			{/* Background Effects */}
			<div className="absolute inset-0 bg-[linear-gradient(rgba(244,201,6,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(244,201,6,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
			<div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white dark:from-[#050505] to-transparent z-10" />
			<div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-[#050505] to-transparent z-10" />

			{/* Floating Elements */}
			<motion.div
				style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
				className="absolute top-1/4 left-10 md:left-20 hidden lg:block opacity-20 pointer-events-none"
			>
				<div className="bg-[#111] p-4 rounded-xl border border-white/10 w-64 rotate-[-6deg]">
					<div className="flex items-center gap-3 mb-3">
						<div className="w-8 h-8 rounded-full bg-[#F4C906]/20 flex items-center justify-center text-[#F4C906]">
							<TrendingUp size={16} />
						</div>
						<div>
							<div className="text-xs text-gray-400">Term Sheet Signed</div>
							<div className="text-sm font-bold text-white">
								$2.5M Seed Round
							</div>
						</div>
					</div>
					<div className="h-1 bg-white/10 rounded-full overflow-hidden">
						<div className="h-full w-3/4 bg-[#F4C906]" />
					</div>
				</div>
			</motion.div>

			<motion.div
				style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
				className="absolute bottom-1/3 right-10 md:right-20 hidden lg:block opacity-20 pointer-events-none"
			>
				<div className="bg-[#111] p-4 rounded-xl border border-white/10 w-64 rotate-[6deg]">
					<div className="flex items-center gap-3 mb-3">
						<div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
							<Globe size={16} />
						</div>
						<div>
							<div className="text-xs text-gray-400">Global Network</div>
							<div className="text-sm font-bold text-white">
								500+ VCs Connected
							</div>
						</div>
					</div>
					<div className="flex -space-x-2">
						{[1, 2, 3, 4].map((i) => (
							<div
								key={i}
								className="w-6 h-6 rounded-full bg-gray-700 border border-[#111]"
							/>
						))}
					</div>
				</div>
			</motion.div>

			<div className="container mx-auto px-4 text-center z-20 relative">
				<motion.div
					style={{ y, opacity }}
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.2 }}
						className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4C906]/10 border border-[#F4C906]/20 text-[#F4C906] font-medium text-sm mb-8"
					>
						<ShieldCheck size={14} />
						<span>Vetted Investor Network Access</span>
					</motion.div>

					<h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light mb-8 leading-[1.1]">
						Unlock{" "}
						<span className="text-[#F4C906] italic relative">
							$65M+
							<svg
								className="absolute w-full h-3 -bottom-1 left-0 text-[#F4C906]/30"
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
						</span>{" "}
						<br />
						in capital potential.
					</h1>

					<p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
						We don't just build decks. We architect fundraising strategies and
						open doors to the world's most exclusive venture capital networks.
					</p>

					<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
						<CtaButton className="px-10 py-5 uppercase tracking-widest text-sm w-full sm:w-auto group">
							<span className="flex items-center gap-2">
								Apply for Access
								<ArrowRight
									size={16}
									className="group-hover:translate-x-1 transition-transform"
								/>
							</span>
						</CtaButton>
						<CtaButton
							variant="dark"
							className="px-10 py-5 uppercase tracking-widest text-sm w-full sm:w-auto group"
						>
							View Case Studies
						</CtaButton>
					</div>

					<div className="mt-16 pt-8 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
						{/* Simple text placeholders for logos - in real app would be images */}
						{["Sequoia", "a16z", "Y Combinator", "Techstars"].map((name) => (
							<span
								key={name}
								className="text-xl font-serif font-bold text-gray-400 dark:text-gray-600"
							>
								{name}
							</span>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}

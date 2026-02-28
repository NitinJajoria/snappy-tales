"use client";

import { motion } from "framer-motion";
import CtaButton from "@/Components/ui/Button";

export default function VisualHero() {
	return (
		<section className="relative h-[calc(100vh-80px)] py-20 bg-white text-black dark:bg-[#0A0A0A] dark:text-white flex flex-col items-center justify-center overflow-hidden">
			{/* Dynamic Background */}
			<div className="absolute inset-0 z-0 overflow-hidden">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-100/50 via-transparent to-transparent dark:from-white/5" />
				<motion.div
					animate={{
						opacity: [0.3, 0.6, 0.3],
						scale: [1, 1.1, 1],
					}}
					transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
					className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-yellow-500/40 rounded-full blur-[120px]"
				/>
				<motion.div
					animate={{
						opacity: [0.2, 0.5, 0.2],
						scale: [1, 1.2, 1],
					}}
					transition={{
						duration: 10,
						repeat: Infinity,
						ease: "easeInOut",
						delay: 1,
					}}
					className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-purple-500/40 rounded-full blur-[120px]"
				/>
				<div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
			</div>

			<motion.div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					className="mb-8"
				>
					<span className="px-5 py-2 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-md text-sm font-semibold tracking-wide uppercase">
						Visual Identity Design
					</span>
				</motion.div>

				<motion.h1
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
					className="text-4xl md:text-5xl lg:text-7xl font-black text-black dark:text-white leading-[1.1] md:leading-[1] tracking-tight mb-8"
				>
					Brands that <br />
					<span className="relative inline-block text-[#F4C906]">
						feel
						<motion.svg
							initial={{ pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 1, delay: 1, ease: "easeInOut" }}
							className="absolute -bottom-2 left-0 w-full h-4 text-[#F4C906]"
							viewBox="0 0 100 10"
							preserveAspectRatio="none"
						>
							<path
								d="M0 5 Q 50 10 100 5"
								fill="none"
								stroke="currentColor"
								strokeWidth="6"
								strokeLinecap="round"
							/>
						</motion.svg>
					</span>{" "}
					before they read.
				</motion.h1>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.4, duration: 0.8 }}
					className="mt-6 text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
				>
					We create visual languages that speak directly to your audience&apos;s
					subconscious, building trust in milliseconds.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.6, duration: 0.8 }}
					className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center w-full"
				>
					<CtaButton>Start Transformation</CtaButton>
					<CtaButton variant="dark">View Our Work</CtaButton>
				</motion.div>
			</motion.div>
		</section>
	);
}

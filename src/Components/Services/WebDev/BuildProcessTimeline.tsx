"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Clock, Zap, Rocket } from "lucide-react";

const milestones = [
	{
		week: "Week 1-2",
		phase: "Discovery & Architecture",
		icon: <Clock className="w-6 h-6" />,
		deliverables: [
			"Technical Specification",
			"Wireframes",
			"Database Schema",
			"Project Roadmap",
		],
		description:
			"We align on goals, define the tech stack, and map out the entire user journey before writing a single line of code.",
	},
	{
		week: "Week 3-6",
		phase: "MVP Development",
		icon: <Zap className="w-6 h-6" />,
		deliverables: [
			"Core Features Implementation",
			"API Development",
			"Frontend Components",
			"Weekly Demos",
		],
		description:
			"Agile sprints focused on building the core value proposition. You get testable builds every week.",
	},
	{
		week: "Week 7-8",
		phase: "QA & Refinement",
		icon: <CheckCircle2 className="w-6 h-6" />,
		deliverables: [
			"End-to-End Testing",
			"Performance Optimization",
			"Security Audit",
			"Bug Fixes",
		],
		description:
			"Rigorous testing across devices and browsers to ensure a flawless user experience.",
	},
	{
		week: "Week 9+",
		phase: "Launch & Iterate",
		icon: <Rocket className="w-6 h-6" />,
		deliverables: [
			"Production Deployment",
			"Analytics Setup",
			"Post-Launch Support",
			"Feature Roadmap",
		],
		description:
			"We handle the deployment pipeline and monitor real-world performance to ensure a successful liftoff.",
	},
];

export default function BuildProcessTimeline() {
	const [activeStep, setActiveStep] = useState(0);

	return (
		<section className="py-24 bg-white text-black dark:bg-[#050505] dark:text-white">
			<div className="container mx-auto px-4">
				<div className="text-center mb-20">
					<h2 className="text-4xl md:text-5xl font-bold mb-6">
						From <span className="text-[#F4C906]">Concept</span> to{" "}
						<span className="text-[#F4C906]">Code</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
						A transparent, predictable delivery process designed to ship
						high-quality software on time.
					</p>
				</div>

				<div className="relative">
					{/* Horizontal Line (Desktop) */}
					<div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-black/10 dark:bg-white/10 -translate-y-1/2 z-0" />

					<div className="grid md:grid-cols-4 gap-8 relative z-10">
						{milestones.map((milestone, index) => (
							<motion.div
								key={index}
								className={`relative flex flex-col items-center cursor-pointer group`}
								onClick={() => setActiveStep(index)}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
							>
								{/* Milestone Dot */}
								<div
									className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 border-2 ${
										activeStep === index
											? "bg-[#F4C906] border-[#F4C906] text-black shadow-[0_0_20px_rgba(244,201,6,0.5)] scale-110"
											: "bg-white dark:bg-[#0A0A0A] border-black/20 dark:border-white/20 text-gray-500 group-hover:border-[#F4C906] group-hover:text-[#F4C906]"
									}`}
								>
									{milestone.icon}
								</div>

								{/* Content */}
								<div className="text-center">
									<div
										className={`text-sm font-mono mb-2 ${activeStep === index ? "text-[#F4C906]" : "text-gray-500"}`}
									>
										{milestone.week}
									</div>
									<h3
										className={`text-lg font-bold mb-2 transition-colors ${activeStep === index ? "text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}
									>
										{milestone.phase}
									</h3>
								</div>
							</motion.div>
						))}
					</div>

					{/* Expanded Details Panel */}
					<div className="mt-16 bg-black/5 dark:bg-[#111] rounded-2xl border border-black/10 dark:border-white/10 p-8 md:p-12 relative overflow-hidden">
						<div className="absolute top-0 right-0 p-32 bg-[#F4C906]/5 blur-[100px] rounded-full pointer-events-none" />

						<AnimatePresence mode="wait">
							<motion.div
								key={activeStep}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -20 }}
								transition={{ duration: 0.3 }}
								className="grid md:grid-cols-2 gap-12 items-center"
							>
								<div>
									<h3 className="text-3xl font-bold text-black dark:text-white mb-4">
										{milestones[activeStep].phase}
									</h3>
									<p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
										{milestones[activeStep].description}
									</p>
									<div className="bg-[#F4C906] inline-block px-4 py-2 rounded-lg text-black font-bold">
										{milestones[activeStep].week}
									</div>
								</div>

								<div className="bg-black/5 dark:bg-black/50 rounded-xl p-6 border border-black/10 dark:border-white/5">
									<h4 className="text-black dark:text-white font-semibold mb-6 flex items-center gap-2">
										<div className="w-1.5 h-1.5 rounded-full bg-[#F4C906]" />
										Key Deliverables
									</h4>
									<ul className="space-y-4">
										{milestones[activeStep].deliverables.map((item, i) => (
											<li
												key={i}
												className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
											>
												<div className="w-6 h-6 rounded-full bg-black/10 dark:bg-white/5 flex items-center justify-center text-[#F4C906]">
													<CheckCircle2 size={14} />
												</div>
												{item}
											</li>
										))}
									</ul>
								</div>
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</section>
	);
}

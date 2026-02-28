"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Flag, Rocket, TrendingUp, Settings } from "lucide-react";
import { useState } from "react";

const stages = [
	{
		id: "pre-launch",
		label: "Pre-launch",
		icon: Flag,
		focus: "Validation",
		activities: [
			"Problem/Solution Fit",
			"ICP Hypothesis",
			"Beta Waitlist",
			"Messaging Test",
		],
	},
	{
		id: "launch",
		label: "Launch",
		icon: Rocket,
		focus: "Traction",
		activities: [
			"Product Hunt",
			"Cold Outbound",
			"Founder-led Sales",
			"Initial Feedback Loop",
		],
	},
	{
		id: "traction",
		label: "Traction",
		icon: CheckCircle2,
		focus: "Retention",
		activities: [
			"Product-Market Fit",
			"Churn Analysis",
			"Referral Program",
			"Channel Experiments",
		],
	},
	{
		id: "scale",
		label: "Scale",
		icon: TrendingUp,
		focus: "Growth",
		activities: [
			"Paid Acquisition",
			"Content Engine",
			"Sales Team Hiring",
			"Market Expansion",
		],
	},
	{
		id: "systematic",
		label: "Systematic",
		icon: Settings,
		focus: "Optimization",
		activities: [
			"RevOps Implementation",
			"Predictable Revenue",
			"Category Dominance",
			"New Product Lines",
		],
	},
];

export default function StageBasedRoadmap() {
	const [activeStage, setActiveStage] = useState(0);

	return (
		<section className="py-24 bg-white dark:bg-[#0A0A0A] text-black dark:text-white transition-colors duration-300">
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<h2 className="text-4xl font-bold mb-4">
						The <span className="text-[#F4C906]">Journey</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400">
						From idea to institution. We guide you through every phase of
						growth.
					</p>
				</div>

				{/* Timeline Visualization */}
				<div className="relative mb-16 px-4">
					<div className="w-full hidden md:block absolute top-1/4 left-0 h-1 bg-gray-200 dark:bg-white/10 -translate-y-1/2 rounded-full" />
					<div
						className="hidden md:block absolute top-1/4 left-0 h-1 bg-[#F4C906] -translate-y-1/2 rounded-full transition-all duration-500"
						style={{ width: `${(activeStage / (stages.length - 1)) * 100}%` }}
					/>

					<div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-0 relative">
						{stages.map((stage, i) => (
							<div
								key={i}
								className="flex flex-col items-center relative z-10 group cursor-pointer"
								onClick={() => setActiveStage(i)}
							>
								<div
									className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
										i <= activeStage
											? "bg-[#F4C906] border-[#F4C906] text-black"
											: "bg-white dark:bg-[#111] border-gray-200 dark:border-white/20 text-gray-400"
									}`}
								>
									<stage.icon size={24} />
								</div>
								<h3
									className={`mt-4 font-bold text-lg transition-colors ${i === activeStage ? "text-[#F4C906]" : "text-gray-600 dark:text-gray-400"}`}
								>
									{stage.label}
								</h3>
								<div className="text-xs uppercase tracking-wider text-gray-500 mt-1">
									{stage.focus}
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Detail Card */}
				<div className="max-w-4xl mx-auto">
					<motion.div
						key={activeStage}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.3 }}
						className="bg-gray-50 dark:bg-[#111] rounded-2xl p-8 border border-gray-200 dark:border-white/10 shadow-lg"
					>
						<div className="flex flex-col md:flex-row gap-8 items-center">
							<div className="w-full md:w-1/3 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-gray-200 dark:border-white/10 pb-6 md:pb-0 md:pr-6">
								<div className="w-20 h-20 bg-[#F4C906]/20 rounded-full flex items-center justify-center text-[#F4C906] mb-4">
									{(() => {
										const Icon = stages[activeStage].icon;
										return <Icon size={40} />;
									})()}
								</div>
								<h3 className="text-2xl font-bold mb-2">
									{stages[activeStage].label}
								</h3>
								<div className="px-3 py-1 bg-[#F4C906] text-black font-bold text-sm rounded-full">
									Focus: {stages[activeStage].focus}
								</div>
							</div>

							<div className="w-full md:w-2/3">
								<h4 className="text-lg font-semibold mb-4 text-gray-500 dark:text-gray-400 uppercase tracking-widest">
									Key Activities
								</h4>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									{stages[activeStage].activities.map((activity, idx) => (
										<div
											key={idx}
											className="flex items-center gap-3 bg-white dark:bg-black/20 p-3 rounded-lg border border-gray-200 dark:border-white/5"
										>
											<div className="w-2 h-2 rounded-full bg-[#F4C906]" />
											<span className="font-medium">{activity}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}

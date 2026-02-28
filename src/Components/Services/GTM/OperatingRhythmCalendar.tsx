"use client";

import { motion } from "framer-motion";
import { Clock, Calendar, RefreshCcw } from "lucide-react";

const rhythms = [
	{
		title: "Weekly",
		subtitle: "Sprints & Standups",
		items: ["Pipeline Review", "Experiment Updates", "Blocker Removal"],
		icon: Clock,
		color: "text-blue-500",
		bg: "bg-blue-500/10",
		border: "border-blue-500/20",
	},
	{
		title: "Monthly",
		subtitle: "Reviews & Retros",
		items: ["KPI Deep Dive", "Budget Reconciliation", "Content Calendar"],
		icon: Calendar,
		color: "text-[#F4C906]",
		bg: "bg-[#F4C906]/10",
		border: "border-[#F4C906]/30",
	},
	{
		title: "Quarterly",
		subtitle: "Planning & OKRs",
		items: ["Strategy Refresh", "Board Deck Prep", "Hiring Plan"],
		icon: RefreshCcw,
		color: "text-purple-500",
		bg: "bg-purple-500/10",
		border: "border-purple-500/20",
	},
];

export default function OperatingRhythmCalendar() {
	return (
		<section className="py-24 bg-gray-50 dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
			<div className="container mx-auto px-4 text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="text-4xl font-bold mb-4">
						Operating <span className="text-[#F4C906]">Rhythm</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
						Consistency beats intensity. We install the meeting cadences that
						keep your team aligned and accountable.
					</p>
				</motion.div>

				<div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
					{/* Connecting Line (Desktop) */}
					<div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 dark:bg-white/10 -z-10" />

					{rhythms.map((rhythm, i) => (
						<motion.div
							key={i}
							className="group relative"
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: i * 0.2 }}
						>
							{/* Icon Node */}
							<motion.div
								whileHover={{ scale: 1.1, rotate: 360 }}
								transition={{ duration: 0.6 }}
								className={`w-24 h-24 mx-auto rounded-full ${rhythm.bg} border-4 ${rhythm.border} flex items-center justify-center mb-8 shadow-lg z-10 bg-white dark:bg-[#111]`}
							>
								<rhythm.icon size={32} className={rhythm.color} />
							</motion.div>

							{/* Card */}
							<motion.div
								whileHover={{ y: -5 }}
								className="bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border border-gray-200 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 text-left h-full"
							>
								<h3 className="text-2xl font-bold mb-1">{rhythm.title}</h3>
								<div
									className={`text-xs font-bold uppercase tracking-wider mb-6 ${rhythm.color}`}
								>
									{rhythm.subtitle}
								</div>

								<ul className="space-y-3">
									{rhythm.items.map((item, idx) => (
										<li
											key={idx}
											className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400"
										>
											<div
												className={`w-1.5 h-1.5 rounded-full ${rhythm.color.replace("text-", "bg-")}`}
											/>
											{item}
										</li>
									))}
								</ul>
							</motion.div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}

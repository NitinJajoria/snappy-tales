"use client";

import { motion } from "framer-motion";
import { Calendar as CalendarIcon } from "lucide-react";

const milestones = [
	{ month: "Month 1", label: "Narrative & Assets", active: true },
	{ month: "Month 2", label: "Data Room Build", active: true },
	{ month: "Month 3", label: "Investor Outreach", active: false },
	{ month: "Month 4", label: "Partner Meetings", active: false },
	{ month: "Month 5", label: "Term Sheets", active: false },
	{ month: "Month 6", label: "Closing & Wire", active: false },
];

export default function CapitalCalendar() {
	return (
		<section className="py-24 bg-[#111] text-white overflow-hidden">
			<div className="container mx-auto px-4 text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="text-4xl font-serif mb-12">
						Capital <span className="text-[#F4C906]">Calendar</span>
					</h2>
				</motion.div>

				<div className="relative max-w-6xl mx-auto mt-20">
					{/* Timeline Line */}
					<div className="absolute top-2/3 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full hidden md:block" />

					<div className="grid grid-cols-2 md:grid-cols-6 gap-8 relative z-10">
						{milestones.map((milestone, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.1 }}
								className="flex flex-col items-center"
							>
								<div
									className={`w-12 h-12 rounded-full border-4 flex items-center justify-center bg-[#111] z-10 mb-4 transition-colors ${i < 2 ? "border-[#F4C906] text-[#F4C906]" : "border-gray-700 text-gray-700"}`}
								>
									<CalendarIcon size={20} />
								</div>

								<div className="flex-1 bg-[#0A0A0A] border border-white/10 p-4 rounded-xl w-full hover:border-[#F4C906]/50 transition-colors">
									<div className="text-xs text-gray-500 uppercase tracking-wider mb-1">
										{milestone.month}
									</div>
									<div
										className={`font-bold text-sm ${i < 2 ? "text-white" : "text-gray-400"}`}
									>
										{milestone.label}
									</div>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

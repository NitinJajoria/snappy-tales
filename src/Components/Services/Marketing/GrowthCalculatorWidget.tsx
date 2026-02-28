"use client";

import { useState } from "react";

export default function GrowthCalculatorWidget() {
	const [traffic, setTraffic] = useState(10000);
	const [conversion, setConversion] = useState(2);
	const [aov, setAov] = useState(50);

	const currentRevenue = traffic * (conversion / 100) * aov;
	const potentialRevenue = currentRevenue * 1.5; // Dummy logic: 50% lift

	return (
		<section className="py-24 bg-white dark:bg-[#111] text-black dark:text-white transition-colors duration-300">
			<div className="container mx-auto px-4">
				<div className="max-w-4xl mx-auto bg-gray-50 dark:bg-[#0A0A0A] rounded-2xl border border-gray-200 dark:border-white/10 p-8 md:p-12 shadow-2xl transition-colors duration-300">
					<div className="text-center mb-12">
						<h2 className="text-3xl font-bold mb-4">
							Calculate Your{" "}
							<span className="text-[#F4C906]">Growth Potential</span>
						</h2>
						<p className="text-gray-600 dark:text-gray-400">
							See how small optimizations compound into massive revenue gains.
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-12">
						<div className="space-y-8">
							<div>
								<label className="flex justify-between text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
									Monthly Traffic
									<span className="text-black dark:text-white">
										{traffic.toLocaleString()}
									</span>
								</label>
								<input
									type="range"
									min="1000"
									max="100000"
									step="1000"
									value={traffic}
									onChange={(e) => setTraffic(Number(e.target.value))}
									className="w-full accent-[#F4C906] h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
								/>
							</div>
							<div>
								<label className="flex justify-between text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
									Conversion Rate (%)
									<span className="text-black dark:text-white">
										{conversion}%
									</span>
								</label>
								<input
									type="range"
									min="0.1"
									max="10"
									step="0.1"
									value={conversion}
									onChange={(e) => setConversion(Number(e.target.value))}
									className="w-full accent-[#F4C906] h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
								/>
							</div>
							<div>
								<label className="flex justify-between text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
									Average Order Value ($)
									<span className="text-black dark:text-white">${aov}</span>
								</label>
								<input
									type="range"
									min="10"
									max="500"
									step="10"
									value={aov}
									onChange={(e) => setAov(Number(e.target.value))}
									className="w-full accent-[#F4C906] h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
								/>
							</div>
						</div>

						<div className="bg-white dark:bg-[#111] rounded-xl p-8 border border-gray-200 dark:border-white/5 flex flex-col justify-center text-center shadow-sm dark:shadow-none transition-colors duration-300">
							<div className="mb-6">
								<div className="text-gray-500 text-sm uppercase tracking-wider mb-1">
									Current Monthly Revenue
								</div>
								<div className="text-3xl font-bold text-gray-800 dark:text-gray-300">
									${Math.round(currentRevenue).toLocaleString()}
								</div>
							</div>

							<div className="pt-6 border-t border-gray-200 dark:border-white/10">
								<div className="text-[#F4C906] text-sm font-bold uppercase tracking-wider mb-1">
									Potential with Snappy Tales
								</div>
								<div className="text-5xl font-bold text-black dark:text-white">
									${Math.round(potentialRevenue).toLocaleString()}
								</div>
								<div className="text-green-600 dark:text-green-500 text-sm mt-2 font-medium">
									+$
									{Math.round(
										potentialRevenue - currentRevenue,
									).toLocaleString()}{" "}
									/ month
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

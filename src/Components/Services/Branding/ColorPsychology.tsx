"use client";

import { useState } from "react";

const colors = [
	{ hex: "#EF4444", name: "Red", emotion: "Passion, Energy, Urgency" },
	{ hex: "#3B82F6", name: "Blue", emotion: "Trust, Calm, Stability" },
	{ hex: "#10B981", name: "Green", emotion: "Growth, Health, Money" },
	{ hex: "#F4C906", name: "Yellow", emotion: "Optimism, Clarity, Warmth" },
	{ hex: "#8B5CF6", name: "Purple", emotion: "Creativity, Wisdom, Luxury" },
];

export default function ColorPsychology() {
	const [activeColor, setActiveColor] = useState(colors[3]); // Default Yellow

	return (
		<section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white">
			<div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
				<div className="md:w-1/2">
					<h2 className="text-4xl font-bold mb-6">
						Color <span className="text-[#F4C906]">Psychology</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
						We don't pick colors because they look pretty. We pick them based on
						the psychological response they trigger in your target audience.
					</p>

					<div
						className="p-8 rounded-2xl transition-colors duration-500 text-white shadow-xl"
						style={{ backgroundColor: activeColor.hex }}
					>
						<h3 className="text-3xl font-bold mb-2">{activeColor.name}</h3>
						<p className="text-xl opacity-90">{activeColor.emotion}</p>
					</div>
				</div>

				<div className="md:w-1/2 flex justify-center">
					<div className="relative w-64 h-64">
						{/* Simple Color Wheel Representation */}
						{colors.map((c, i) => (
							<button
								key={i}
								onClick={() => setActiveColor(c)}
								className={`absolute w-16 h-16 rounded-full border-4 border-black/10 dark:border-white shadow-lg transition-transform hover:scale-110 focus:scale-110 focus:outline-none ${activeColor.name === c.name ? "scale-125 z-10 ring-4 ring-black/10 dark:ring-white/10" : ""}`}
								style={{
									backgroundColor: c.hex,
									top: `${50 + 40 * Math.sin(i * ((2 * Math.PI) / colors.length))}%`,
									left: `${50 + 40 * Math.cos(i * ((2 * Math.PI) / colors.length))}%`,
									transform: `translate(-50%, -50%) ${activeColor.name === c.name ? "scale(1.2)" : "scale(1)"}`,
								}}
							/>
						))}
						<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 text-sm font-bold uppercase tracking-widest">
							Select
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

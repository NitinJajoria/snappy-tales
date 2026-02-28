"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, User, Heart, Share2, MoreHorizontal } from "lucide-react";

export default function UiInteractionPlayground() {
	const [toggle, setToggle] = useState(false);
	const [sliderValue, setSliderValue] = useState(50);
	const [isLiked, setIsLiked] = useState(false);

	return (
		<section className="py-24 bg-white text-black dark:bg-[#111] dark:text-white flex flex-col items-center overflow-hidden">
			<div className="container mx-auto px-4">
				<div className="text-center mb-16">
					<motion.h2
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className="text-4xl md:text-5xl font-bold mb-6"
					>
						Interactive <span className="text-[#F4C906]">Playground</span>
					</motion.h2>
					<p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
						Experience our design system in action. Interact with the components
						below to see how we prioritize feedback and usability.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
					{/* Controls Column */}
					<div className="space-y-8">
						{/* Buttons Section */}
						<div className="bg-gray-50 dark:bg-[#1A1A1A] p-8 rounded-2xl border border-black/5 dark:border-white/5">
							<h3 className="text-xl font-bold mb-6 flex items-center gap-2">
								<span className="w-2 h-8 bg-[#F4C906] rounded-full" /> Buttons &
								States
							</h3>
							<div className="flex flex-wrap gap-4">
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									className="px-6 py-3 bg-[#F4C906] text-black font-bold rounded-lg shadow-[0_4px_0_#d4ac0d] active:shadow-none active:translate-y-1 transition-all"
								>
									Primary Action
								</motion.button>

								<motion.button
									whileHover={{
										scale: 1.05,
										borderColor: "#F4C906",
										color: "#F4C906",
									}}
									whileTap={{ scale: 0.95 }}
									className="px-6 py-3 border-2 border-black/10 dark:border-white/10 font-bold rounded-lg transition-colors"
								>
									Secondary
								</motion.button>

								<motion.button
									whileHover={{
										scale: 1.05,
										backgroundColor: "rgba(244, 201, 6, 0.1)",
									}}
									whileTap={{ scale: 0.95 }}
									className="px-6 py-3 text-[#F4C906] font-bold rounded-lg transition-colors flex items-center gap-2"
								>
									Ghost Button
								</motion.button>
							</div>
						</div>

						{/* Form Elements */}
						<div className="bg-gray-50 dark:bg-[#1A1A1A] p-8 rounded-2xl border border-black/5 dark:border-white/5">
							<h3 className="text-xl font-bold mb-6 flex items-center gap-2">
								<span className="w-2 h-8 bg-[#F4C906] rounded-full" />{" "}
								Micro-Interactions
							</h3>

							<div className="space-y-8">
								{/* Toggle */}
								<div className="flex items-center justify-between">
									<span className="font-medium">Push Notifications</span>
									<div
										onClick={() => setToggle(!toggle)}
										className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-300 ${toggle ? "bg-[#F4C906]" : "bg-gray-300 dark:bg-gray-700"}`}
									>
										<motion.div
											layout
											className="w-6 h-6 bg-white rounded-full shadow-md"
											animate={{ x: toggle ? 24 : 0 }}
										/>
									</div>
								</div>

								{/* Slider */}
								<div className="space-y-3">
									<div className="flex justify-between">
										<span className="font-medium">Intensity</span>
										<span className="text-[#F4C906] font-bold">
											{sliderValue}%
										</span>
									</div>
									<div className="relative h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
										<motion.div
											className="absolute top-0 left-0 h-full bg-[#F4C906]"
											initial={{ width: "50%" }}
											animate={{ width: `${sliderValue}%` }}
										/>
										<input
											type="range"
											min="0"
											max="100"
											value={sliderValue}
											onChange={(e) => setSliderValue(Number(e.target.value))}
											className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
										/>
									</div>
								</div>

								{/* Checkbox Group */}
								<div className="space-y-3">
									<span className="font-medium block mb-2">Options</span>
									{["Daily Digest", "Weekly Summary"].map((item) => (
										<label
											key={item}
											className="flex items-center gap-3 cursor-pointer group"
										>
											<div className="relative w-5 h-5 border-2 border-gray-400 dark:border-gray-600 rounded flex items-center justify-center transition-colors group-hover:border-[#F4C906]">
												<input
													type="checkbox"
													className="peer appearance-none w-full h-full absolute inset-0 cursor-pointer"
												/>
												<Check
													className="w-3.5 h-3.5 text-[#F4C906] opacity-0 peer-checked:opacity-100 transition-opacity"
													strokeWidth={4}
												/>
											</div>
											<span className="text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors">
												{item}
											</span>
										</label>
									))}
								</div>
							</div>
						</div>
					</div>

					{/* Preview Column */}
					<div className="space-y-8">
						{/* Card Component */}
						<div className="bg-gray-50 dark:bg-[#1A1A1A] p-8 rounded-2xl border border-black/5 dark:border-white/5 h-full flex flex-col justify-center">
							<h3 className="text-xl font-bold mb-8 flex items-center gap-2">
								<span className="w-2 h-8 bg-[#F4C906] rounded-full" /> Card
								Component
							</h3>

							<motion.div
								whileHover={{ y: -10 }}
								className="bg-white dark:bg-[#222] rounded-2xl overflow-hidden shadow-xl max-w-sm mx-auto w-full border border-black/5 dark:border-white/5"
							>
								<div className="h-40 bg-gradient-to-br from-[#F4C906] to-orange-500 relative p-6 flex flex-col justify-between">
									<div className="flex justify-between items-start text-white/80">
										<span className="bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white">
											PRO
										</span>
										<MoreHorizontal className="w-6 h-6 cursor-pointer hover:text-white transition-colors" />
									</div>
									<div className="flex items-center gap-4">
										<div className="w-16 h-16 bg-white rounded-full p-1 shadow-lg">
											<div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
												<User className="w-8 h-8 text-gray-400" />
											</div>
										</div>
										<div className="text-white">
											<div className="font-bold text-lg">Alex Morgan</div>
											<div className="text-sm opacity-90">Product Designer</div>
										</div>
									</div>
								</div>

								<div className="p-6">
									<div className="flex justify-between items-center mb-6">
										<div className="flex gap-4 text-center">
											<div>
												<div className="font-bold text-lg">1.2k</div>
												<div className="text-xs text-gray-500">Followers</div>
											</div>
											<div>
												<div className="font-bold text-lg">840</div>
												<div className="text-xs text-gray-500">Following</div>
											</div>
										</div>
										<motion.button
											whileTap={{ scale: 0.9 }}
											onClick={() => setIsLiked(!isLiked)}
											className={`p-3 rounded-full ${isLiked ? "bg-red-50 text-red-500" : "bg-gray-100 dark:bg-gray-800 text-gray-500"} transition-colors`}
										>
											<Heart
												className={`w-6 h-6 ${isLiked ? "fill-current" : ""}`}
											/>
										</motion.button>
									</div>

									<p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
										Passionate about creating intuitive and beautiful user
										interfaces. Focused on accessibility and design systems.
									</p>

									<div className="flex gap-3">
										<button className="flex-1 py-2.5 bg-black dark:bg-white text-white dark:text-black font-bold rounded-lg text-sm hover:opacity-90 transition-opacity">
											Follow
										</button>
										<button className="p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
											<Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
										</button>
									</div>
								</div>
							</motion.div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

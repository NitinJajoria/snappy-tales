"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
	{
		title: "FinTech Dashboard",
		industry: "Finance",
		tech: ["React", "D3.js", "Node.js"],
		kpi: "+45% User Retention",
		image: "/images/portfolio/capitalhub.png",
		description:
			"A comprehensive financial dashboard for tracking investments and market trends in real-time.",
	},
	{
		title: "E-commerce Platform",
		industry: "Retail",
		tech: ["Next.js", "Shopify", "Tailwind"],
		kpi: "2.5x Conversion Rate",
		image: "/images/portfolio/parenting-plus.png",
		description:
			"High-performance e-commerce store with seamless checkout and personalized recommendations.",
	},
	{
		title: "AI Content Generator",
		industry: "SaaS",
		tech: ["Python", "React", "OpenAI"],
		kpi: "10k+ Daily Users",
		image: "/images/portfolio/ai-startup.png",
		description:
			"AI-powered tool for generating marketing copy and blog posts in seconds.",
	},
	{
		title: "Healthcare App",
		industry: "Healthcare",
		tech: ["React Native", "Firebase"],
		kpi: "98% Patient Satisfaction",
		image: "/images/portfolio/safetyonline.png",
		description:
			"Mobile application connecting patients with doctors for virtual consultations.",
	},
];

export default function ProjectShowcaseSlider() {
	const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [expandedProject, setExpandedProject] = useState<number | null>(null);

	const scrollPrev = useCallback(
		() => emblaApi && emblaApi.scrollPrev(),
		[emblaApi],
	);
	const scrollNext = useCallback(
		() => emblaApi && emblaApi.scrollNext(),
		[emblaApi],
	);

	const onSelect = useCallback(() => {
		if (!emblaApi) return;
		setSelectedIndex(emblaApi.selectedScrollSnap());
	}, [emblaApi]);

	useEffect(() => {
		if (!emblaApi) return;
		emblaApi.on("select", onSelect);
	}, [emblaApi, onSelect]);

	return (
		<section className="py-24 bg-white text-black dark:bg-[#0A0A0A] dark:text-white overflow-hidden">
			<div className="container mx-auto px-4 mb-12 flex justify-between items-end">
				<div>
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						Featured <span className="text-[#F4C906]">Projects</span>
					</h2>
					<p className="text-gray-600 dark:text-gray-400 max-w-xl">
						See how we've helped companies transform their digital presence with
						cutting-edge technology.
					</p>
				</div>
				<div className="flex gap-4">
					<button
						onClick={scrollPrev}
						className="p-3 rounded-full border border-black/10 dark:border-white/10 hover:bg-[#F4C906] hover:text-black transition-colors"
					>
						<ChevronLeft size={24} />
					</button>
					<button
						onClick={scrollNext}
						className="p-3 rounded-full border border-black/10 dark:border-white/10 hover:bg-[#F4C906] hover:text-black transition-colors"
					>
						<ChevronRight size={24} />
					</button>
				</div>
			</div>

			<div className="overflow-hidden" ref={emblaRef}>
				<div className="flex gap-8 px-4">
					{projects.map((project, index) => (
						<div
							key={index}
							className="flex-[0_0_100%] md:flex-[0_0_60%] lg:flex-[0_0_40%] min-w-0 relative group"
						>
							<div
								className="relative h-[500px] rounded-2xl overflow-hidden cursor-pointer border border-black/10 dark:border-white/5 transition-transform duration-500 group-hover:scale-[1.02]"
								onClick={() => setExpandedProject(index)}
							>
								<div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900">
									<img
										src={project.image}
										alt={project.title}
										className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
										onError={(e) => {
											(e.target as HTMLImageElement).style.display = "none"; // Hide if broken
										}}
									/>
								</div>

								<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 flex flex-col justify-end text-white">
									<div className="mb-4">
										<span className="bg-[#F4C906] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
											{project.industry}
										</span>
										<h3 className="text-3xl font-bold mb-2 group-hover:text-[#F4C906] transition-colors">
											{project.title}
										</h3>
										<div className="flex gap-2 text-sm text-gray-300 mb-4">
											{project.tech.join(" • ")}
										</div>
									</div>

									<div className="flex justify-between items-end border-t border-white/10 pt-4">
										<div>
											<div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
												Impact
											</div>
											<div className="text-xl font-bold text-[#F4C906]">
												{project.kpi}
											</div>
										</div>
										<div className="bg-white/10 p-2 rounded-full group-hover:bg-[#F4C906] group-hover:text-black transition-colors">
											<ArrowUpRight size={20} />
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			<AnimatePresence>
				{expandedProject !== null && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
						onClick={() => setExpandedProject(null)}
					>
						<motion.div
							initial={{ scale: 0.9, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.9, opacity: 0 }}
							className="bg-white text-black dark:bg-[#111] dark:text-white border border-black/10 dark:border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
							onClick={(e) => e.stopPropagation()}
						>
							<button
								onClick={() => setExpandedProject(null)}
								className="absolute top-4 right-4 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white"
							>
								Close
							</button>

							<div className="grid md:grid-cols-2 gap-8">
								<div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden">
									<img
										src={projects[expandedProject].image}
										alt={projects[expandedProject].title}
										className="w-full h-full object-cover"
									/>
								</div>
								<div>
									<h3 className="text-3xl font-bold mb-2 text-[#F4C906]">
										{projects[expandedProject].title}
									</h3>
									<p className="text-gray-600 dark:text-gray-300 mb-6">
										{projects[expandedProject].description}
									</p>

									<div className="mb-6">
										<h4 className="text-black dark:text-white font-semibold mb-2">
											Technologies
										</h4>
										<div className="flex flex-wrap gap-2">
											{projects[expandedProject].tech.map((t, i) => (
												<span
													key={i}
													className="px-3 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full text-sm text-gray-600 dark:text-gray-300"
												>
													{t}
												</span>
											))}
										</div>
									</div>

									<div>
										<h4 className="text-black dark:text-white font-semibold mb-2">
											Key Result
										</h4>
										<div className="text-4xl font-bold text-black dark:text-white">
											{projects[expandedProject].kpi}
										</div>
									</div>
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}

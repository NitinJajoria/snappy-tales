"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import CtaButton from "@/Components/ui/Button";

const codeSnippets = [
	`// Optimized Next.js Server Action
export async function createProject(data: FormData) {
  'use server'
  const project = await db.project.create({
    data: {
      name: data.get('name'),
      tech: ['Next.js', 'PostgreSQL'],
      status: 'deploying'
    }
  });
  revalidatePath('/dashboard');
  return project;
}`,
	`// React Native Performance
const HeavyList = memo(({ data }) => (
  <FlashList
    data={data}
    estimatedItemSize={100}
    renderItem={({ item }) => <Card item={item} />}
    onEndReached={loadMore}
  />
));`,
	`// AWS Lambda Handler
export const handler = async (event) => {
  const { body } = event;
  const processed = await processImage(body.image);
  return {
    statusCode: 200,
    body: JSON.stringify({ url: processed.s3Url })
  };
};`,
];

export default function HeroWithLiveDemo() {
	const [currentSnippet, setCurrentSnippet] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
		}, 5000);
		return () => clearInterval(interval);
	}, []);

	return (
		<section className="relative min-h-[90vh] bg-white text-black dark:bg-[#0A0A0A] dark:text-white flex items-center overflow-hidden py-10 px-10 lg:px-20">
			{/* Background Elements */}
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(244,201,6,0.05),transparent_50%)]" />

			<div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
				{/* Left Content */}
				<motion.div
					initial={{ opacity: 0, x: -50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8 }}
				>
					<div className="flex items-center gap-3 mb-6">
						{/* <div className="h-px w-12 bg-[#F4C906]" /> */}
						<span className="text-[#F4C906] font-medium tracking-wider uppercase text-sm">
							Product Engineering Excellence
						</span>
					</div>

					<h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
						Technical depth meets{" "}
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4C906] to-[#ffeb80]">
							visual proof.
						</span>
					</h1>

					<p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg leading-relaxed">
						We don't just build websites; we engineer digital products. From
						scalable backends to pixel-perfect frontends, we deliver the
						engineering muscle your vision demands.
					</p>

					<div className="flex flex-wrap gap-4">
						<CtaButton className="px-8 py-4">
							Start Your Build
						</CtaButton>
						<CtaButton variant="dark" className="px-8 py-4">
							View Technical Specs
						</CtaButton>
					</div>

					<div className="mt-12 flex gap-8 border-t border-black/10 dark:border-white/10 pt-8">
						<div>
							<div className="text-3xl font-bold text-black dark:text-white mb-1">
								98<span className="text-[#F4C906] text-xl">%</span>
							</div>
							<div className="text-sm text-gray-600 dark:text-gray-500">Lighthouse Score</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-black dark:text-white mb-1">
								0.1<span className="text-[#F4C906] text-xl">s</span>
							</div>
							<div className="text-sm text-gray-600 dark:text-gray-500">Avg. TTFB</div>
						</div>
						<div>
							<div className="text-3xl font-bold text-black dark:text-white mb-1">
								100<span className="text-[#F4C906] text-xl">%</span>
							</div>
							<div className="text-sm text-gray-600 dark:text-gray-500">Type Safe</div>
						</div>
					</div>
				</motion.div>

				{/* Right Live Demo */}
				<motion.div
					initial={{ opacity: 0, x: 50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="relative"
				>
					<div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#111] shadow-2xl">
						{/* Window Controls */}
						<div className="bg-[#1a1a1a] px-4 py-3 flex items-center gap-2 border-b border-white/5">
							<div className="w-3 h-3 rounded-full bg-red-500" />
							<div className="w-3 h-3 rounded-full bg-yellow-500" />
							<div className="w-3 h-3 rounded-full bg-green-500" />
							<div className="ml-4 text-xs text-gray-500 font-mono">
								src/core/engine.ts
							</div>
						</div>

						{/* Code Content */}
						<div className="p-6 font-mono text-sm overflow-hidden h-[400px] relative">
							<motion.div
								key={currentSnippet}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
								transition={{ duration: 0.5 }}
								className="absolute inset-0 p-6"
							>
								<pre className="text-gray-300">
									<code
										dangerouslySetInnerHTML={{
											__html: codeSnippets[currentSnippet]
												.replace(
													/const|let|var|function|return|export|async|await|import|from/g,
													'<span class="text-[#c678dd]">$&</span>',
												)
												.replace(
													/'[^']*'/g,
													'<span class="text-[#98c379]">$&</span>',
												)
												.replace(
													/\/\/.*/g,
													'<span class="text-[#5c6370] italic">$&</span>',
												)
												.replace(/class="text-/g, 'className="text-'), // Fix for react
										}}
									/>
								</pre>
							</motion.div>

							{/* Typing Cursor Effect Overlay */}
							<div className="absolute bottom-6 right-6 flex items-center gap-2 bg-[#F4C906]/10 px-3 py-1 rounded-full border border-[#F4C906]/20">
								<div className="w-2 h-2 rounded-full bg-[#F4C906] animate-pulse" />
								<span className="text-[#F4C906] text-xs font-mono">
									Compiling...
								</span>
							</div>
						</div>
					</div>

					{/* Floating Badge */}
					<motion.div
						animate={{ y: [0, -10, 0] }}
						transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
						className="absolute -bottom-6 -left-6 bg-[#1a1a1a] p-4 rounded-lg border border-white/10 shadow-xl max-w-[200px]"
					>
						<div className="flex items-center gap-3 mb-2">
							<div className="w-2 h-2 rounded-full bg-green-500" />
							<span className="text-xs text-gray-400">System Status</span>
						</div>
						<div className="text-sm font-bold text-white">
							All systems operational
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}

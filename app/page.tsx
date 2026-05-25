"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export default function HomePage() {
	const [greeting, setGreeting] = useState("Good Morning");
	const [shouldAnimate, setShouldAnimate] = useState(true);

	useEffect(() => {
		// Determine standard time-of-day greeting
		const hour = new Date().getHours();
		if (hour < 12) setGreeting("Good Morning");
		else if (hour < 18) setGreeting("Good Afternoon");
		else setGreeting("Good Evening");

		// Run sessionStorage check to prevent loop on routing clicks
		const hasLoaded = sessionStorage.getItem("greetingsLoaded");
		if (hasLoaded) {
			setShouldAnimate(false);
		} else {
			sessionStorage.setItem("greetingsLoaded", "true");
		}
	}, []);

	return (
		<div className="container mx-auto px-4 max-w-4xl pt-12 md:pt-20">
			{/* Hero Section */}
			<section
				aria-label="Introduction"
				className="relative flex flex-col items-center justify-center text-center py-16 overflow-hidden"
			>
				{/* Background Ambient Radial Glow */}
				<div
					aria-hidden="true"
					className="absolute top-1/2 left-1/2 z-0 h-96 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/10 blur-3xl will-change-transform dark:bg-indigo-950/20"
				/>

				<div className="relative z-10 flex flex-col items-center gap-y-6 max-w-2xl">
					{/* Floating Badge */}
					<div className="group flex items-center gap-2 rounded-full bg-white/40 border border-black/5 px-3 py-1 text-xs backdrop-blur-md dark:bg-white/5 dark:border-white/10 text-neutral-800 dark:text-neutral-300 shadow-sm transition-all duration-300 hover:scale-[1.02]">
						<span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-white font-mono text-[10px] uppercase">
							New
						</span>
						<span>Full-Stack Architect & Solo-preneur Portfolio</span>
					</div>

					{/* Title with Instrument Serif & BluuNext variables */}
					<h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight text-neutral-900 dark:text-white max-w-xl">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							{shouldAnimate ? (
								<motion.span
									initial={{ opacity: 0, y: 15 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.8 }}
								>
									{greeting}, I'm
								</motion.span>
							) : (
								`${greeting}, I'm`
							)}
						</span>
						<span className="font-bluu text-5xl md:text-7xl block tracking-wide mt-2">
							{portfolioConfig.name}
						</span>
					</h1>

					{/* Customized Biography copy */}
					<p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 font-light leading-relaxed mt-4 max-w-md">
						{portfolioConfig.bio}
					</p>

					{/* Action Buttons */}
					<div className="flex items-center gap-4 mt-6">
						<Link
							href="/projects"
							className="px-6 py-2.5 rounded-full font-medium text-sm bg-black text-white hover:bg-neutral-800 transition-all dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-md"
						>
							Explore Work
						</Link>
						<Link
							href="/contact"
							className="px-6 py-2.5 rounded-full font-medium text-sm border border-black/10 hover:bg-black/5 transition-all dark:border-white/10 dark:hover:bg-white/5"
						>
							Let's Connect
						</Link>
					</div>
				</div>
			</section>

			{/* Bento curved grids */}
			<section aria-label="Overview Grid" className="my-16">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-12">
					{/* Let's Build Together */}
					<div className="col-span-1 md:col-span-7 rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[280px]">
						<div className="flex flex-col justify-between h-full relative z-10">
							<div>
								<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider block mb-1">
									Collaboration
								</span>
								<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/90">
									Let's Build Together
								</h3>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 max-w-sm">
									Clear communication, quick iterations, and production-grade
									architectures designed to scale.
								</p>
							</div>
							<div className="mt-8">
								<Link
									href="/contact"
									className="inline-flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline"
								>
									Start a conversation
									<svg
										className="size-4"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<title>Arrow Icon</title>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M14 5l7 7m0 0l-7 7m7-7H3"
										/>
									</svg>
								</Link>
							</div>
						</div>
						{/* Decal Background Overlay */}
						<div className="absolute right-0 bottom-0 opacity-10 dark:opacity-20 translate-x-10 translate-y-10 group-hover:scale-105 transition-all duration-500">
							<svg
								className="w-56 h-56"
								viewBox="0 0 100 100"
								fill="currentColor"
							>
								<title>Grid Decal</title>
								<circle
									cx="50"
									cy="50"
									r="40"
									stroke="currentColor"
									strokeWidth="2"
									fill="none"
								/>
								<line
									x1="10"
									y1="50"
									x2="90"
									y2="50"
									stroke="currentColor"
									strokeWidth="1"
								/>
								<line
									x1="50"
									y1="10"
									x2="50"
									y2="90"
									stroke="currentColor"
									strokeWidth="1"
								/>
							</svg>
						</div>
					</div>

					{/* Tech Stack */}
					<div className="col-span-1 md:col-span-5 rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[280px]">
						<div className="flex flex-col justify-between h-full relative z-10">
							<div>
								<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider block mb-1">
									Expertise
								</span>
								<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/90">
									Tech Stack
								</h3>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2">
									Next.js 15, React 19, TypeScript, Tauri, Rust, and Cloudflare
									Workers/D1 architectures.
								</p>
							</div>
							<div className="mt-8 flex flex-wrap gap-2">
								{["Next.js", "Tauri", "Rust", "Cloudflare", "React 19"].map(
									(tech) => (
										<span
											key={tech}
											className="px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 dark:bg-white/5 dark:text-neutral-300 text-xs font-mono"
										>
											{tech}
										</span>
									),
								)}
							</div>
						</div>
					</div>

					{/* What You Get */}
					<div className="col-span-1 md:col-span-4 rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[280px]">
						<div className="flex flex-col justify-between h-full">
							<div>
								<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider block mb-1">
									Quality
								</span>
								<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/90">
									What You Get
								</h3>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2">
									Strict type-safety, clean Biome rules, automated lint
									validations, and sub-millisecond edge routes.
								</p>
							</div>
							<div className="mt-4">
								<Link
									href="/projects"
									className="text-xs font-mono text-neutral-400 uppercase tracking-widest hover:text-black dark:hover:text-white"
								>
									View Projects →
								</Link>
							</div>
						</div>
					</div>

					{/* Flexible Timezones */}
					<div className="col-span-1 md:col-span-4 rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[280px]">
						<div className="flex flex-col justify-between h-full">
							<div>
								<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider block mb-1">
									Availability
								</span>
								<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/90">
									Global Reach
								</h3>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2">
									Based in India, working seamlessly across international
									developer and creator teams globally.
								</p>
							</div>
							<div className="mt-4 flex items-center gap-1.5">
								<span className="size-2 rounded-full bg-green-500 animate-pulse" />
								<span className="text-xs font-mono text-neutral-400 uppercase">
									Available for contracts
								</span>
							</div>
						</div>
					</div>

					{/* Uses */}
					<div className="col-span-1 md:col-span-4 rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[280px]">
						<div className="flex flex-col justify-between h-full">
							<div>
								<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider block mb-1">
									Gear
								</span>
								<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/90">
									Uses
								</h3>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2">
									Favorite software setups: Zed editor, Ghostty terminal,
									Karabiner, and Claude CLI.
								</p>
							</div>
							<div className="mt-4">
								<Link
									href="/uses"
									className="text-xs font-mono text-neutral-400 uppercase tracking-widest hover:text-black dark:hover:text-white"
								>
									Inspect Stack →
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}

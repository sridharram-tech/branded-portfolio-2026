"use client";

import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export default function AboutPage() {
	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			<section aria-label="About Biography" className="flex flex-col gap-8">
				{/* Title and Eyebrow */}
				<div className="flex flex-col gap-2">
					<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
						Introduction
					</span>
					<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							Biography of
						</span>
						<span className="font-bluu text-5xl block tracking-wide mt-2">
							{portfolioConfig.name}
						</span>
					</h1>
				</div>

				{/* Avatar / Branding Decal Mock */}
				<div className="relative w-full aspect-video rounded-[24px] bg-white border border-black/5 p-4 dark:bg-[#111113] dark:border-white/5 shadow-sm overflow-hidden flex items-center justify-center">
					<div className="absolute top-4 left-4 flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-blue-600 animate-pulse" />
						<span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
							Active Edge Node
						</span>
					</div>
					<div className="text-center select-none">
						<span className="font-bluu text-6xl text-neutral-300 dark:text-neutral-800 block select-none">
							{portfolioConfig.firstName[0]}
						</span>
						<span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mt-2">
							Full-Stack Architect
						</span>
					</div>
				</div>

				{/* Paragraph Narratives from portfolioConfig */}
				<div className="flex flex-col gap-6 text-neutral-700 dark:text-neutral-300 font-light leading-relaxed text-base md:text-lg">
					{portfolioConfig.aboutText.map((paragraph) => (
						<p key={paragraph}>{paragraph}</p>
					))}
				</div>

				{/* Timeline / Experience Bento summary */}
				<div className="mt-8 flex flex-col gap-4">
					<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/95">
						Core Capabilities
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="rounded-[20px] bg-white border border-black/5 p-5 dark:bg-[#111113] dark:border-white/5 shadow-sm">
							<h4 className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
								Systems Engineering
							</h4>
							<p className="text-sm font-light text-neutral-500 dark:text-neutral-400">
								Designing edge-native architectures utilizing Next.js 15,
								Cloudflare Workers, hyper-speed caching, and compiled
								WebAssembly pipelines.
							</p>
						</div>
						<div className="rounded-[20px] bg-white border border-black/5 p-5 dark:bg-[#111113] dark:border-white/5 shadow-sm">
							<h4 className="font-mono text-xs text-neutral-400 uppercase tracking-wider mb-2">
								Desktop & Native
							</h4>
							<p className="text-sm font-light text-neutral-500 dark:text-neutral-400">
								Building robust cross-platform desktop utilities using Tauri,
								React, and type-safe systems interfaces in Rust.
							</p>
						</div>
					</div>
				</div>

				{/* Call to Action */}
				<div className="mt-8 pt-8 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
					<span className="text-sm font-light text-neutral-500 dark:text-neutral-400">
						Need some system assistance?
					</span>
					<Link
						href="/contact"
						className="px-5 py-2 rounded-full font-medium text-xs bg-black text-white hover:bg-neutral-800 transition-all dark:bg-white dark:text-black dark:hover:bg-neutral-200"
					>
						Let's Build Together
					</Link>
				</div>
			</section>
		</div>
	);
}

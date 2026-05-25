import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Blog | Handpicked Insights",
	description:
		"Explore tutorials, deep dives, and lessons on React, Next.js, TypeScript, and modern web development from a full-stack engineer.",
};

const posts = [
	{
		slug: "why-i-switched-to-turbopack",
		title: "Why I Switched to Turbopack for Production",
		summary:
			"Turbopack's incremental bundling is a game-changer. Here's what changed when I moved our codebase.",
		date: "May 20, 2026",
		readTime: "5 min read",
		tags: ["Next.js", "Turbopack", "Performance"],
	},
	{
		slug: "building-bento-grid-nextjs",
		title: "Building a Bento Grid Layout in Next.js",
		summary:
			"A step-by-step walkthrough of building the exact bento grid layout you see on modern portfolios.",
		date: "Apr 15, 2026",
		readTime: "8 min read",
		tags: ["Next.js", "CSS", "Design"],
	},
	{
		slug: "framer-motion-scroll-animations",
		title: "Scroll-Driven Animations with Framer Motion",
		summary:
			"How to implement buttery-smooth scroll animations that don't tank your Lighthouse score.",
		date: "Mar 2, 2026",
		readTime: "6 min read",
		tags: ["Framer Motion", "Animation", "React"],
	},
	{
		slug: "typescript-strict-mode-guide",
		title: "TypeScript Strict Mode: A Practical Guide",
		summary:
			"Strict mode catches real bugs. Here's how to enable it incrementally without breaking everything.",
		date: "Feb 10, 2026",
		readTime: "10 min read",
		tags: ["TypeScript", "Best Practices"],
	},
];

function HatchColumn() {
	return (
		<div
			aria-hidden="true"
			className="w-full border-x"
			style={{
				backgroundImage:
					"linear-gradient(45deg,#d4d4d4 12.50%,transparent 12.50%,transparent 50%,#d4d4d4 50%,#d4d4d4 62.50%,transparent 62.50%,transparent 100%)",
				backgroundSize: "5px 5px",
				maskImage: "linear-gradient(to bottom, transparent, black 10rem)",
			}}
		/>
	);
}

export default function BlogPage() {
	return (
		<>
			{/* Paper texture header */}
			<div
				className="absolute inset-0 z-[-1] h-[450px] w-full overflow-hidden bg-neutral-100/70 dark:bg-neutral-950/90"
				style={{
					maskImage: "linear-gradient(rgb(0, 0, 0) 40%, rgba(0, 0, 0, 0) 100%)",
				}}
			>
				<img
					alt="crumpled paper texture"
					src="/images/crumpled-paper.avif"
					className="pointer-events-none absolute inset-0 z-[-1] h-[450px] w-full select-none object-cover mix-blend-overlay"
				/>
			</div>

			<div className="container relative flex flex-col max-sm:px-1">
				<div className="grid flex-1 grid-cols-[12px_1fr_12px] lg:grid-cols-[32px_1fr_32px]">
					<HatchColumn />
					<div className="relative col-span-1 min-w-0 pt-36">
						<main className="px-4 lg:px-5">
							<h1
								className="relative z-2 mb-[4rem] max-w-xl font-medium text-5xl tracking-tight sm:text-5xl md:text-6xl"
								style={{
									textShadow:
										"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
								}}
							>
								<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
									Writing
								</p>
								<span className="inline-block font-instrument-serif">
									Handpicked{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										Insights
									</span>
								</span>
							</h1>

							<div className="flex flex-col divide-y divide-neutral-200 pb-24 dark:divide-neutral-800">
								{posts.map((post) => (
									<Link
										key={post.slug}
										href={`/blog/${post.slug}`}
										className="group flex flex-col gap-2 py-8 transition-colors"
									>
										<div className="flex items-start justify-between gap-4">
											<h2 className="font-bluu text-xl text-neutral-900 leading-snug group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400 transition-colors">
												{post.title}
											</h2>
											<svg
												fill="none"
												height="20"
												viewBox="0 0 24 24"
												width="20"
												xmlns="http://www.w3.org/2000/svg"
												className="mt-1 shrink-0 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-indigo-500"
											>
												<path
													d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18"
													stroke="currentColor"
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="1.5"
												/>
											</svg>
										</div>
										<p className="font-light text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl">
											{post.summary}
										</p>
										<div className="flex items-center gap-3 mt-1">
											<span className="font-mono text-xs text-neutral-400">
												{post.date}
											</span>
											<span className="text-neutral-300 dark:text-neutral-700">
												·
											</span>
											<span className="font-mono text-xs text-neutral-400">
												{post.readTime}
											</span>
											<div className="flex gap-1.5">
												{post.tags.map((tag) => (
													<span
														key={tag}
														className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[9px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
													>
														{tag}
													</span>
												))}
											</div>
										</div>
									</Link>
								))}
							</div>
						</main>
					</div>
					<HatchColumn />
				</div>
			</div>
		</>
	);
}

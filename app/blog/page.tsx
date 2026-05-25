import type { Metadata } from "next";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export const metadata: Metadata = {
	title: "Blog | Handpicked Insights - Aayush Bharti",
	description:
		"Explore tutorials, deep dives, and lessons on React, Next.js, TypeScript, and modern web development from a full-stack engineer.",
};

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

// All blog tags from source
const allTags = [
	"nextjs",
	"react",
	"performance",
	"web-vitals",
	"developer-tools",
	"terminal",
	"neovim",
	"workflow",
	"mdx",
	"tutorial",
	"career",
	"learning",
	"developer-mindset",
];

export default function BlogPage() {
	const { blog } = portfolioConfig;
	const featuredPosts = blog.filter((p) => p.featured);
	const latestPosts = blog.filter((p) => !p.featured);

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
							{/* Page heading */}
							<h1
								className="relative z-2 mb-8 max-w-xl font-medium text-5xl tracking-tight sm:text-5xl md:text-6xl"
								style={{
									textShadow:
										"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
								}}
							>
								<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
									The Pensieve
								</p>
								<span className="inline-block font-instrument-serif">
									Handpicked{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										Insights
									</span>
								</span>
							</h1>

							{/* Tag filter pills — horizontal scroll */}
							<div className="mb-8 flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
								<span className="shrink-0 font-mono text-xs text-neutral-500 dark:text-neutral-400 mr-1">
									All Posts
								</span>
								{allTags.map((tag) => (
									<span
										key={tag}
										className="shrink-0 inline-flex cursor-pointer items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-xs text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 transition-colors"
									>
										{tag}
									</span>
								))}
							</div>

							{/* Search button row */}
							<div className="mb-10">
								<button
									type="button"
									className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
								>
									Search posts
									<kbd className="ml-auto font-mono text-xs text-neutral-400 dark:text-neutral-600">
										⌘ K
									</kbd>
								</button>
							</div>

							{/* Featured articles */}
							{featuredPosts.length > 0 && (
								<section className="mb-10">
									<h2 className="mb-4 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
										Featured articles
									</h2>
									<div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
										{featuredPosts.map((post) => (
											<Link
												key={post.slug}
												href={`/blog/${post.slug}`}
												className="group flex flex-col gap-2 px-6 py-6 bg-white dark:bg-neutral-900/60 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
											>
												<div className="flex items-start justify-between gap-4">
													<div className="flex items-center gap-2">
														<span className="inline-flex items-center rounded-full bg-indigo-100 dark:bg-indigo-900/40 px-2.5 py-0.5 font-mono text-[10px] text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
															Featured
														</span>
													</div>
													<span className="font-mono text-xs text-neutral-400 shrink-0">
														{post.readingTime} · {post.publishedAt}
													</span>
												</div>
												<h3 className="font-bluu text-xl text-neutral-900 leading-snug group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400 transition-colors">
													{post.title}
												</h3>
												<p className="font-light text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
													{post.excerpt}
												</p>
												<div className="flex items-center gap-2 mt-1 flex-wrap">
													{post.tags.map((tag) => (
														<span
															key={tag}
															className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[9px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
														>
															{tag}
														</span>
													))}
												</div>
												<div className="flex items-center gap-1.5 mt-1 text-sm text-indigo-600 dark:text-indigo-400 font-medium">
													Read blog post
													<svg
														fill="none"
														height="16"
														viewBox="0 0 24 24"
														width="16"
														xmlns="http://www.w3.org/2000/svg"
														className="group-hover:translate-x-1 transition-transform"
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
											</Link>
										))}
									</div>
								</section>
							)}

							{/* Latest articles */}
							<section className="mb-16">
								<h2 className="mb-4 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
									Latest articles
								</h2>
								<div className="flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800">
									{latestPosts.map((post) => (
										<Link
											key={post.slug}
											href={`/blog/${post.slug}`}
											className="group flex flex-col gap-2 py-6 transition-colors"
										>
											<div className="flex items-start justify-between gap-4">
												<h3 className="font-bluu text-xl text-neutral-900 leading-snug group-hover:text-indigo-600 dark:text-neutral-100 dark:group-hover:text-indigo-400 transition-colors">
													{post.title}
												</h3>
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
											<p className="font-light text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
												{post.excerpt}
											</p>
											<div className="flex items-center gap-3 mt-1 flex-wrap">
												<span className="font-mono text-xs text-neutral-400">
													{post.readingTime}
												</span>
												<span className="text-neutral-300 dark:text-neutral-700">
													·
												</span>
												<span className="font-mono text-xs text-neutral-400">
													{post.publishedAt}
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
											<span className="text-sm text-neutral-500 dark:text-neutral-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
												Read blog post
											</span>
										</Link>
									))}
								</div>
							</section>
						</main>
					</div>
					<HatchColumn />
				</div>
			</div>
		</>
	);
}

"use client";

import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export default function BlogPage() {
	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			{/* Page Header */}
			<div className="flex flex-col gap-2 mb-10">
				<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
					Writing
				</span>
				<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
					<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
						Articles and
					</span>
					<span className="font-bluu text-5xl block tracking-wide mt-2">
						Technical Thoughts
					</span>
				</h1>
			</div>

			{/* Articles Feed */}
			<section aria-label="Blog posts feed" className="flex flex-col gap-6">
				{portfolioConfig.blog.map((post) => (
					<article
						key={post.slug}
						className="rounded-[20px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300"
					>
						<div className="flex flex-col gap-2">
							<div className="flex items-center justify-between text-xs font-mono text-neutral-400">
								<span>{post.publishedAt}</span>
								<span className="px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-white/5 text-[9px] uppercase tracking-wider">
									ARTICLE
								</span>
							</div>
							<h3 className="font-bluu text-lg text-neutral-800 dark:text-white/95 mt-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
								<Link href={`/blog/${post.slug}`}>{post.title}</Link>
							</h3>
							<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-1 leading-relaxed">
								{post.summary}
							</p>
							<div className="mt-3">
								<Link
									href={`/blog/${post.slug}`}
									className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
								>
									Read Article →
								</Link>
							</div>
						</div>
					</article>
				))}
			</section>
		</div>
	);
}

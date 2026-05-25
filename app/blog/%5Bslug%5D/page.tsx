import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioConfig } from "@/config/portfolio";

interface Props {
	params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: Props) {
	const { slug } = await params;
	const post = portfolioConfig.blog.find((b) => b.slug === slug);

	if (!post) {
		notFound();
	}

	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			<article className="flex flex-col gap-6">
				{/* Back button */}
				<div>
					<Link
						href="/blog"
						className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-200"
					>
						← Back to Blog
					</Link>
				</div>

				{/* Header */}
				<div className="flex flex-col gap-2">
					<span className="font-mono text-neutral-400 text-xs">
						{post.publishedAt}
					</span>
					<h1 className="text-3xl md:text-4xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							Technical Article:
						</span>
						<span className="font-bluu text-3xl block tracking-wide mt-2">
							{post.title}
						</span>
					</h1>
				</div>

				{/* Divider */}
				<hr className="border-black/5 dark:border-white/5 my-4" />

				{/* Article Body */}
				<div className="prose dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300 font-light leading-relaxed text-base md:text-lg">
					<h2 className="font-bluu text-2xl text-neutral-900 dark:text-white mb-4 mt-6">
						Overview
					</h2>
					<p>{post.summary}</p>
					<p className="mt-4">
						To optimize page loads and ensure standard, longevity-ready
						rendering paths, this article's contents run natively under Next.js
						15, and is compiled directly using standard React hooks and global
						theme tokens.
					</p>
					<h2 className="font-bluu text-2xl text-neutral-900 dark:text-white mb-4 mt-6">
						Next.js 15 Optimizations
					</h2>
					<p>
						Using standard SPA layout links instead of full HTML page refreshes
						completely eliminates horizontal layout redraws, providing a smooth
						single-page transition for personal developer portals.
					</p>
				</div>
			</article>
		</div>
	);
}

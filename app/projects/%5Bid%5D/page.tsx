import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioConfig } from "@/config/portfolio";

interface Props {
	params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: Props) {
	const { id } = await params;
	const project = portfolioConfig.projects.find((p) => p.id === id);

	if (!project) {
		notFound();
	}

	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			<section className="flex flex-col gap-8">
				{/* Back Button */}
				<div>
					<Link
						href="/projects"
						className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-200"
					>
						← Back to Projects
					</Link>
				</div>

				{/* Header */}
				<div className="flex flex-col gap-2">
					<div className="flex flex-wrap gap-1.5 mb-2">
						{project.tags.map((tag) => (
							<span
								key={tag}
								className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 dark:bg-white/5 dark:text-neutral-400 text-[10px] font-mono"
							>
								{tag}
							</span>
						))}
					</div>
					<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							Case Study:
						</span>
						<span className="font-bluu text-4xl block tracking-wide mt-2">
							{project.title}
						</span>
					</h1>
				</div>

				{/* Asset Cover Frame Mockup */}
				<div className="relative w-full aspect-video rounded-[24px] bg-white border border-black/5 p-4 dark:bg-[#111113] dark:border-white/5 shadow-sm overflow-hidden flex items-center justify-center">
					<div className="absolute top-4 left-4 flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-blue-600 animate-pulse" />
						<span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
							Local Asset Core
						</span>
					</div>
					<div className="text-center select-none">
						<span className="font-bluu text-4xl text-neutral-300 dark:text-neutral-800 block select-none">
							{project.title}
						</span>
						<span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mt-2">
							Premium Curated Work
						</span>
					</div>
				</div>

				{/* Explanatory Long Description */}
				<div className="flex flex-col gap-6 text-neutral-700 dark:text-neutral-300 font-light leading-relaxed text-base md:text-lg">
					<p>{project.longDescription || project.description}</p>
					<p>
						This utility is engineered strictly under optimal Next.js 15
						standards. It incorporates strict type checks, custom styling
						tokens, 100% local font files (BluuNext, CoreMono, Outfit), and
						executes with extreme rendering performance.
					</p>
				</div>

				{/* case links */}
				<div className="mt-8 pt-8 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
					<div className="flex items-center gap-4">
						{project.githubUrl && (
							<a
								href={`https://${project.githubUrl}`}
								target="_blank"
								rel="noreferrer"
								className="px-5 py-2 rounded-full font-medium text-xs bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition-all dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10"
							>
								GitHub Repository
							</a>
						)}
						{project.liveUrl && (
							<a
								href={`https://${project.liveUrl}`}
								target="_blank"
								rel="noreferrer"
								className="px-5 py-2 rounded-full font-medium text-xs bg-black text-white hover:bg-neutral-800 transition-all dark:bg-white dark:text-black dark:hover:bg-neutral-200"
							>
								Live Application
							</a>
						)}
					</div>
				</div>
			</section>
		</div>
	);
}

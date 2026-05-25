"use client";

import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export default function ProjectsPage() {
	return (
		<div className="container mx-auto px-4 max-w-4xl pt-12 md:pt-20">
			{/* Page Header */}
			<div className="flex flex-col gap-2 mb-10">
				<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
					Portfolio
				</span>
				<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
					<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
						Curated and Built
					</span>
					<span className="font-bluu text-5xl block tracking-wide mt-2">
						Projects & Utilities
					</span>
				</h1>
				<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 max-w-md">
					A showcase of premium desktop programs, distributed API caching
					engines, and high-fidelity frontends designed to scale.
				</p>
			</div>

			{/* Bento Curved Projects Grid */}
			<section aria-label="Curated Projects" className="my-8">
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
					{portfolioConfig.projects.map((project) => (
						<div
							key={project.id}
							className="rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300 min-h-[300px] flex flex-col justify-between"
						>
							<div className="relative z-10 flex flex-col gap-4">
								{/* Tags */}
								<div className="flex flex-wrap gap-1.5">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500 dark:bg-white/5 dark:text-neutral-400 text-[10px] font-mono"
										>
											{tag}
										</span>
									))}
								</div>

								{/* Content */}
								<div>
									<span className="font-mono text-neutral-400 text-[10px] uppercase tracking-wider block mb-1">
										Featured Project
									</span>
									<h3 className="font-bluu text-lg text-neutral-800 dark:text-white/95">
										{project.title}
									</h3>
									<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 leading-relaxed">
										{project.description}
									</p>
								</div>
							</div>

							{/* Call to Actions */}
							<div className="mt-8 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between relative z-10">
								<Link
									href={`/projects/${project.id}`}
									className="text-xs font-mono text-neutral-400 uppercase tracking-widest hover:text-black dark:hover:text-white transition-colors duration-200"
								>
									Case Study →
								</Link>
								<div className="flex items-center gap-3">
									{project.githubUrl && (
										<a
											href={`https://${project.githubUrl}`}
											target="_blank"
											rel="noreferrer"
											className="text-neutral-400 hover:text-black dark:hover:text-white"
										>
											<svg
												className="size-4"
												fill="currentColor"
												viewBox="0 0 24 24"
												xmlns="http://www.w3.org/2000/svg"
											>
												<title>GitHub Icon</title>
												<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
											</svg>
										</a>
									)}
									{project.liveUrl && (
										<a
											href={`https://${project.liveUrl}`}
											target="_blank"
											rel="noreferrer"
											className="text-neutral-400 hover:text-black dark:hover:text-white"
										>
											<svg
												className="size-4"
												fill="none"
												stroke="currentColor"
												viewBox="0 0 24 24"
												xmlns="http://www.w3.org/2000/svg"
											>
												<title>External Application Link</title>
												<path
													strokeLinecap="round"
													strokeLinejoin="round"
													strokeWidth="2"
													d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
												/>
											</svg>
										</a>
									)}
								</div>
							</div>

							{/* Decal Graphics Background Overlay */}
							<div className="absolute right-0 bottom-0 opacity-5 dark:opacity-10 translate-x-10 translate-y-10 group-hover:scale-105 transition-all duration-500">
								<svg
									className="w-48 h-48"
									viewBox="0 0 100 100"
									fill="currentColor"
								>
									<title>Grid Template Decal</title>
									<rect
										x="10"
										y="10"
										width="80"
										height="80"
										rx="10"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
									/>
									<path
										d="M10 50h80M50 10v80"
										stroke="currentColor"
										strokeWidth="1"
										strokeDasharray="4"
									/>
								</svg>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

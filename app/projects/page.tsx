import type { Metadata } from "next";
import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export const metadata: Metadata = {
	title: "Projects | Case Studies & Experiments - Aayush Bharti",
	description:
		"Curated case studies and projects by Aayush Bharti — full-stack web applications built with React, Next.js, and TypeScript.",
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

const projectColors = [
	"#8b5cf6",
	"#06b6d4",
	"#f97316",
	"#10b981",
	"#f59e0b",
	"#3b82f6",
	"#ec4899",
	"#14b8a6",
];

export default function ProjectsPage() {
	const { projects } = portfolioConfig;

	return (
		<>
			{/* Paper texture */}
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
								className="relative z-2 mb-[4rem] max-w-xl font-medium text-5xl tracking-tight sm:text-5xl md:text-6xl"
								style={{
									textShadow:
										"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
								}}
							>
								<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
									Case Studies
								</p>
								<span className="inline-block font-instrument-serif">
									Curated{" "}
									<span className="px-1 pb-1 italic text-colorfull animate-gradient-x [text-shadow:none]">
										Work
									</span>
								</span>
							</h1>

							{/* Project list — all 8 from config */}
							<div className="flex flex-col gap-16 pb-24">
								{projects.map((project, idx) => {
									const color = projectColors[idx % projectColors.length];
									return (
										<article key={project.id} id={project.id}>
											{/* Project meta */}
											<div className="mb-6 flex items-start justify-between gap-4">
												<div className="space-y-1.5">
													<div className="flex items-center gap-3">
														<span className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider dark:text-neutral-400">
															{project.number}
														</span>
														<div className="h-px w-8 bg-neutral-200 dark:bg-neutral-800" />
														<span className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider dark:text-neutral-400">
															{project.type}
														</span>
													</div>
													<Link
														className="group flex items-center gap-2"
														href={project.liveUrl ?? "#"}
														target={project.liveUrl ? "_blank" : undefined}
														rel={project.liveUrl ? "noreferrer" : undefined}
													>
														<h2 className="font-bluu font-bold text-2xl text-neutral-900 leading-tight dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
															{project.title}
														</h2>
													</Link>
													<p className="font-light text-sm text-neutral-600 dark:text-neutral-400 max-w-lg">
														{project.description}
													</p>
													{/* Tags */}
													<div className="flex flex-wrap gap-2 mt-3">
														{project.tags.map((tag) => (
															<span
																key={tag}
																className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100/60 px-2.5 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
															>
																{tag}
															</span>
														))}
													</div>
												</div>
												<span className="inline-flex shrink-0 w-fit items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
													{project.period}
												</span>
											</div>

											{/* Project thumbnail card */}
											<div
												className="group relative block aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-2xl p-1 transition-transform duration-300 ease-in-out hover:-translate-y-2"
												style={{
													boxShadow: `0 0 0 1px ${color}20, 0 4px 32px ${color}15`,
												}}
											>
												<div
													className="relative flex size-full flex-col items-center justify-between overflow-hidden rounded-xl"
													style={{
														background: `linear-gradient(145deg, ${color}15, ${color}35)`,
													}}
												>
													<div
														className="absolute inset-0 z-1 transition-[transform,filter] duration-500 ease-in-out group-hover:scale-105 group-hover:brightness-110"
														style={{
															background: `radial-gradient(ellipse at center, ${color}30, transparent 70%)`,
														}}
													/>
													<div className="relative z-10 flex h-full items-center justify-center">
														<p
															className="font-bluu text-6xl font-bold"
															style={{ color: `${color}25` }}
														>
															{project.title}
														</p>
													</div>
												</div>
											</div>
										</article>
									);
								})}
							</div>
						</main>
					</div>

					<HatchColumn />
				</div>
			</div>
		</>
	);
}

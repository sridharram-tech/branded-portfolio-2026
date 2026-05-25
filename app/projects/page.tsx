import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Work",
	description:
		"Curated case studies and projects by Sridhar Ram — full-stack web applications built with React, Next.js, and TypeScript.",
};

const projects = [
	{
		id: "keythm",
		num: "01",
		category: "Web App",
		date: "Q2 2026",
		title: "Keythm",
		description:
			"A keyboard sound app that makes every keystroke feel musical and immersive. Built with React, Web Audio API and Framer Motion.",
		tags: ["React", "Web Audio", "TypeScript", "Framer Motion"],
		href: "/projects/keythm",
		color: "#8b5cf6",
		gradient: "from-violet-500/20 to-violet-900/40",
	},
	{
		id: "portfolio",
		num: "02",
		category: "Portfolio",
		date: "Q1 2026",
		title: "Portfolio v4",
		description:
			"Personal portfolio featuring dark mode, bento grid layout, fluid animations, and production-grade performance optimizations.",
		tags: ["Next.js 15", "Tailwind CSS", "Turbopack", "Biome"],
		href: "/projects/portfolio",
		color: "#06b6d4",
		gradient: "from-cyan-500/20 to-cyan-900/40",
	},
	{
		id: "guestbook",
		num: "03",
		category: "Full Stack",
		date: "Q4 2025",
		title: "Guestbook",
		description:
			"GitHub-authenticated guestbook with real-time messages, beautiful card layout, and optimistic UI updates.",
		tags: ["Next.js", "NextAuth", "Prisma", "PostgreSQL"],
		href: "/projects/guestbook",
		color: "#f97316",
		gradient: "from-orange-500/20 to-orange-900/40",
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

export default function ProjectsPage() {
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
										work
									</span>
								</span>
							</h1>

							{/* Project list */}
							<div className="flex flex-col gap-16 pb-24">
								{projects.map((project) => (
									<article key={project.id}>
										{/* Project meta */}
										<div className="mb-6 flex items-start justify-between gap-4">
											<div className="space-y-1.5">
												<div className="flex items-center gap-3">
													<span className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider dark:text-neutral-400">
														{project.num}
													</span>
													<div className="h-px w-8 bg-neutral-200 dark:bg-neutral-800" />
													<span className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider dark:text-neutral-400">
														{project.category}
													</span>
												</div>
												<Link
													className="group flex items-center gap-2"
													href={project.href}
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
												{project.date}
											</span>
										</div>

										{/* Project thumbnail card */}
										<Link
											aria-label={`View Details of ${project.title}`}
											className="group relative block aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-2xl p-1 shadow-border transition-transform duration-300 ease-in-out hover:-translate-y-2"
											draggable={false}
											href={project.href}
										>
											<div
												className={`relative flex size-full flex-col items-center justify-between overflow-hidden rounded-xl bg-gradient-to-br ${project.gradient}`}
											>
												<div
													className="absolute inset-0 z-1 transition-[transform,filter] duration-500 ease-in-out group-hover:scale-105 group-hover:brightness-110"
													style={{
														background: `radial-gradient(ellipse at center, ${project.color}40, transparent 70%)`,
													}}
												/>
												<div className="relative z-10 flex h-full items-center justify-center">
													<p className="font-bluu text-6xl font-bold text-white/10">
														{project.title}
													</p>
												</div>
											</div>
										</Link>
									</article>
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

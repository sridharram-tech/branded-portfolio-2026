"use client";

// ─── USES PAGE (exact from aayushbharti.in source) ────────────────────────────

const sections = [
	{
		category: "Editor & Terminal",
		items: [
			{
				name: "Zed",
				desc: "Blazing fast code editor built in Rust. My daily driver since ditching VS Code.",
				src: "/uses/zed_logo.webp",
			},
			{
				name: "Ghostty",
				desc: "Fast, feature-rich, and native terminal. GPU-accelerated and beautiful.",
				src: "/uses/ghostty_logo.webp",
			},
			{
				name: "Claude Code",
				desc: "AI pair programmer that actually understands codebases. Agentic coding at its best.",
				src: "/uses/claude_code_logo.webp",
			},
		],
	},
	{
		category: "Browser & Productivity",
		items: [
			{
				name: "Arc",
				desc: "The browser company's take on what browsing should feel like. Spaces, boosts, and more.",
				src: "/uses/arc_logo.webp",
			},
			{
				name: "Raycast",
				desc: "Replaced Spotlight entirely. App launcher, clipboard manager, and script runner.",
				src: "/uses/raycast_logo.webp",
			},
			{
				name: "Linear",
				desc: "The best issue tracker ever made. The design and speed are unmatched.",
				src: "/uses/linear_logo.webp",
			},
		],
	},
	{
		category: "Hardware",
		items: [
			{
				name: "MacBook Air M4",
				desc: "13-inch, 16GB RAM, 512GB SSD. The perfect machine for development on the go.",
				src: "/images/mac-m4-air.webp",
			},
		],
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

// App icon card with hover float effect
function AppCard({
	name,
	desc,
	src,
}: {
	name: string;
	desc: string;
	src: string;
}) {
	return (
		<div className="group flex gap-4 rounded-xl border border-neutral-200 bg-white/60 p-4 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50 transition-colors hover:border-indigo-300 dark:hover:border-indigo-800">
			<div className="shrink-0 rounded-[20px] border-2 border-neutral-200 p-2 transition-all duration-500 group-hover:border-indigo-400 group-hover:-translate-y-1 size-16 dark:border-neutral-700">
				<div className="grid h-full place-items-center rounded-xl border-2 border-[#A5AEB81F]/10 bg-[#EDEEF0] shadow-inner dark:border-[#5A5F661F]/10 dark:bg-[#1A1B1E]">
					<img alt={name} src={src} className="h-8 w-8 object-contain" />
				</div>
			</div>
			<div>
				<h3 className="font-bluu text-base text-neutral-800 dark:text-neutral-200">
					{name}
				</h3>
				<p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
					{desc}
				</p>
			</div>
		</div>
	);
}

export default function UsesPage() {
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
							<h1
								className="relative z-2 mb-[4rem] max-w-xl font-medium text-5xl tracking-tight sm:text-5xl md:text-6xl"
								style={{
									textShadow:
										"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
								}}
							>
								<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
									Setup
								</p>
								<span className="inline-block font-instrument-serif">
									Tools, Software &{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										Gear
									</span>
								</span>
							</h1>

							<p className="mb-12 max-w-lg font-light text-base text-neutral-600 dark:text-neutral-400">
								Discover the hardware, software, and dev tools I use daily for
								full-stack development, design, and productivity.
							</p>

							<div className="flex flex-col gap-12 pb-24">
								{sections.map((section) => (
									<section key={section.category}>
										<h2 className="mb-6 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
											{section.category}
										</h2>
										<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
											{section.items.map((item) => (
												<AppCard key={item.name} {...item} />
											))}
										</div>
									</section>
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

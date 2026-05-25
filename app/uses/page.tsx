"use client";

export default function UsesPage() {
	const tools = [
		{
			name: "Zed Editor",
			category: "Editor",
			desc: "Super-fast cooperative code editor built in Rust.",
		},
		{
			name: "Ghostty",
			category: "Terminal",
			desc: "A modern, GPU-accelerated local terminal client.",
		},
		{
			name: "Claude CLI",
			category: "AI Tooling",
			desc: "Interactive command-line coding buddy.",
		},
		{
			name: "Raycast",
			category: "Launcher",
			desc: "Beautiful keyboard-driven workflow replacement for Spotlight.",
		},
		{
			name: "Karabiner-Elements",
			category: "Utility",
			desc: "Premium keyboard layout customizer.",
		},
		{
			name: "Biome",
			category: "Code Quality",
			desc: "Fast compiler, formatter, and linter replacement for ESLint.",
		},
		{
			name: "tmux",
			category: "CLI",
			desc: "Terminal multiplexer designed for smooth workspace session splits.",
		},
		{
			name: "LazyGit",
			category: "CLI Git",
			desc: "Simple and rich terminal UI interface for git.",
		},
	];

	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			{/* Page Header */}
			<div className="flex flex-col gap-2 mb-10">
				<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
					Gear
				</span>
				<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
					<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
						Software Setup and
					</span>
					<span className="font-bluu text-5xl block tracking-wide mt-2">
						Developer Tools
					</span>
				</h1>
				<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 leading-relaxed">
					A detailed list of the software systems and command-line utilities I
					use daily to engineer high-fidelity Next.js codebases.
				</p>
			</div>

			{/* Tools Grid */}
			<section
				aria-label="Developer setup grid"
				className="flex flex-col gap-4"
			>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					{tools.map((tool) => (
						<div
							key={tool.name}
							className="rounded-[20px] bg-white border border-black/5 p-5 dark:bg-[#111113] dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300"
						>
							<div className="flex items-center justify-between">
								<h3 className="font-bluu text-base text-neutral-800 dark:text-white/95">
									{tool.name}
								</h3>
								<span className="px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-white/5 text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
									{tool.category}
								</span>
							</div>
							<p className="text-xs font-light text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
								{tool.desc}
							</p>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

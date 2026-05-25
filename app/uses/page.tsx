import type { Metadata } from "next";
import { portfolioConfig } from "@/config/portfolio";

export const metadata: Metadata = {
	title: "Uses | Tools, Software & Gear - Aayush Bharti",
	description:
		"The hardware, software, dev environment, CLI tools, and daily apps that power my work.",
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

export default function UsesPage() {
	const { uses } = portfolioConfig;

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
									The Gear
								</p>
								<span className="inline-block font-instrument-serif">
									What Powers{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										My Work
									</span>
								</span>
							</h1>

							{/* Sections — numbered layout matching source */}
							<div className="flex flex-col gap-16 pb-24">
								{uses.map((section) => (
									<section key={section.id}>
										{/* Section header: "01 Setup. The Hardware" */}
										<div className="mb-6 flex items-baseline gap-3">
											<span className="font-mono text-xs text-neutral-400 dark:text-neutral-600 uppercase tracking-wider">
												{section.number}
											</span>
											<div className="h-px w-6 bg-neutral-200 dark:bg-neutral-800 self-center" />
											<h2 className="font-bluu text-2xl text-neutral-900 dark:text-white">
												<span className="italic">{section.category}</span>{" "}
												{section.subtitle}
											</h2>
										</div>

										{/* Items — hardware has detail text, others are chips */}
										{section.id === "hardware" ? (
											// Hardware: stacked rows with detail
											<div className="flex flex-col gap-4">
												{section.items.map((item) => (
													<div
														key={item.name}
														className="flex flex-col sm:flex-row sm:items-baseline gap-2"
													>
														<span className="font-medium text-base text-neutral-900 dark:text-white min-w-[200px]">
															{item.name}
														</span>
														{"detail" in item && item.detail && (
															<span className="text-sm text-neutral-500 dark:text-neutral-400">
																{item.detail}
															</span>
														)}
													</div>
												))}
											</div>
										) : (
											// Software/CLI/Apps: chip list
											<div className="flex flex-wrap gap-2">
												{section.items.map((item) => (
													<span
														key={item.name}
														className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 font-mono text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
													>
														{item.name}
													</span>
												))}
											</div>
										)}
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

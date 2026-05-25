"use client";

import { useState } from "react";

const socials = [
	{
		label: "GitHub",
		href: "https://github.com/sridharram-tech",
		handle: "@sridharram-tech",
	},
	{
		label: "LinkedIn",
		href: "https://linkedin.com/in/sridharram",
		handle: "Sridhar Ram",
	},
	{
		label: "X (Twitter)",
		href: "https://x.com/sridharram",
		handle: "@sridharram",
	},
	{
		label: "Email",
		href: "mailto:hello@sridharram.dev",
		handle: "hello@sridharram.dev",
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

export default function ContactPage() {
	const [form, setForm] = useState({ name: "", email: "", message: "" });
	const [sent, setSent] = useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setSent(true);
		setTimeout(() => setSent(false), 3000);
		setForm({ name: "", email: "", message: "" });
	};

	return (
		<>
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
									Get In Touch
								</p>
								<span className="inline-block font-instrument-serif">
									Let&apos;s{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										Connect
									</span>
								</span>
							</h1>

							<div className="grid gap-16 lg:grid-cols-[1fr_1fr] pb-24">
								{/* Form */}
								<div>
									<form onSubmit={handleSubmit} className="flex flex-col gap-5">
										<div>
											<label className="mb-1.5 block font-mono text-xs text-neutral-500 uppercase tracking-wider dark:text-neutral-400">
												Name
											</label>
											<input
												type="text"
												required
												value={form.name}
												onChange={(e) =>
													setForm((f) => ({ ...f, name: e.target.value }))
												}
												placeholder="Your name"
												className="w-full rounded-xl border border-neutral-200 bg-white/60 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 backdrop-blur-sm transition-colors focus:border-indigo-400 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-100 dark:placeholder-neutral-600"
											/>
										</div>
										<div>
											<label className="mb-1.5 block font-mono text-xs text-neutral-500 uppercase tracking-wider dark:text-neutral-400">
												Email
											</label>
											<input
												type="email"
												required
												value={form.email}
												onChange={(e) =>
													setForm((f) => ({ ...f, email: e.target.value }))
												}
												placeholder="you@example.com"
												className="w-full rounded-xl border border-neutral-200 bg-white/60 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 backdrop-blur-sm transition-colors focus:border-indigo-400 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-100 dark:placeholder-neutral-600"
											/>
										</div>
										<div>
											<label className="mb-1.5 block font-mono text-xs text-neutral-500 uppercase tracking-wider dark:text-neutral-400">
												Message
											</label>
											<textarea
												required
												rows={6}
												value={form.message}
												onChange={(e) =>
													setForm((f) => ({ ...f, message: e.target.value }))
												}
												placeholder="Tell me about your project or just say hi..."
												className="w-full resize-none rounded-xl border border-neutral-200 bg-white/60 px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 backdrop-blur-sm transition-colors focus:border-indigo-400 focus:outline-none dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-100 dark:placeholder-neutral-600"
											/>
										</div>
										<button
											type="submit"
											className="group relative inline-flex w-fit cursor-pointer items-center justify-between overflow-hidden rounded-full border border-black/30 bg-black/10 py-2 pr-2 pl-5 font-medium text-base transition-all duration-400 hover:border-black/50 hover:bg-black hover:shadow-black/20 hover:shadow-lg active:scale-[0.98] dark:border-white/10 dark:bg-white/10 dark:hover:border-white/30 dark:hover:bg-white"
										>
											<span className="z-10 text-black transition-colors group-hover:text-white dark:text-white dark:group-hover:text-black">
												{sent ? "Sent! ✓" : "Send Message"}
											</span>
											<span
												aria-hidden="true"
												className="absolute inset-y-1 right-1 w-10 rounded-full bg-black transition-[width] duration-500 group-hover:w-[calc(100%-8px)] dark:bg-white"
											/>
											<span className="z-10 ml-3 flex items-center justify-center overflow-hidden rounded-full bg-black p-2.5 dark:bg-white">
												<svg
													fill="none"
													height="18"
													viewBox="0 0 24 24"
													width="18"
													xmlns="http://www.w3.org/2000/svg"
													className="text-white dark:text-black"
												>
													<path
														d="M18.5 12L4.99997 12"
														stroke="currentColor"
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="1.5"
													/>
													<path
														d="M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"
														stroke="currentColor"
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="1.5"
													/>
												</svg>
											</span>
										</button>
									</form>
								</div>

								{/* Social links */}
								<div className="flex flex-col gap-6">
									<h2 className="font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
										Find me online
									</h2>
									<div className="flex flex-col gap-3">
										{socials.map((s) => (
											<a
												key={s.label}
												href={s.href}
												target="_blank"
												rel="noopener noreferrer"
												className="group flex items-center justify-between rounded-xl border border-neutral-200 bg-white/60 p-4 backdrop-blur-sm transition-all dark:border-neutral-800 dark:bg-neutral-900/50 hover:border-indigo-300 dark:hover:border-indigo-800"
											>
												<div>
													<p className="font-bluu text-sm text-neutral-800 dark:text-neutral-200">
														{s.label}
													</p>
													<p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
														{s.handle}
													</p>
												</div>
												<svg
													fill="none"
													height="18"
													viewBox="0 0 24 24"
													width="18"
													xmlns="http://www.w3.org/2000/svg"
													className="text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-500"
												>
													<path
														d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18"
														stroke="currentColor"
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="1.5"
													/>
												</svg>
											</a>
										))}
									</div>
								</div>
							</div>
						</main>
					</div>
					<HatchColumn />
				</div>
			</div>
		</>
	);
}

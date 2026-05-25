"use client";

import { useState } from "react";

const mockMessages = [
	{
		id: 1,
		author: "Alex Johnson",
		handle: "@alexjohnson",
		avatar: "AJ",
		message:
			"Love the portfolio! The bento grid layout is incredibly clean. 🔥",
		date: "May 20, 2026",
	},
	{
		id: 2,
		author: "Maria Chen",
		handle: "@mariachen",
		avatar: "MC",
		message:
			"The animations are super smooth. What animation library are you using?",
		date: "May 18, 2026",
	},
	{
		id: 3,
		author: "Dev Sharma",
		handle: "@devsharma",
		avatar: "DS",
		message:
			"Incredible work on the Keythm project. The keyboard sounds are addictive!",
		date: "May 15, 2026",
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

export default function GuestbookPage() {
	const [message, setMessage] = useState("");
	const [messages, setMessages] = useState(mockMessages);
	const [name, setName] = useState("");
	const [sent, setSent] = useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!message.trim() || !name.trim()) return;
		const newMsg = {
			id: Date.now(),
			author: name,
			handle: `@${name.toLowerCase().replace(/\s+/g, "")}`,
			avatar: name.slice(0, 2).toUpperCase(),
			message: message,
			date: new Date().toLocaleDateString("en-US", {
				month: "long",
				day: "numeric",
				year: "numeric",
			}),
		};
		setMessages((prev) => [newMsg, ...prev]);
		setMessage("");
		setName("");
		setSent(true);
		setTimeout(() => setSent(false), 2000);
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
									Community
								</p>
								<span className="inline-block font-instrument-serif">
									Sign the{" "}
									<span className="italic text-colorfull animate-gradient-x [text-shadow:none]">
										Guestbook
									</span>
								</span>
							</h1>

							{/* Sign form */}
							<div className="mb-12 rounded-2xl border border-neutral-200 bg-white/60 p-6 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50">
								<p className="mb-4 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
									Leave a message
								</p>
								<form onSubmit={handleSubmit} className="flex flex-col gap-4">
									<input
										type="text"
										required
										value={name}
										onChange={(e) => setName(e.target.value)}
										placeholder="Your name"
										className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 transition-colors focus:border-indigo-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder-neutral-600"
									/>
									<div className="flex gap-3">
										<input
											type="text"
											required
											value={message}
											onChange={(e) => setMessage(e.target.value)}
											placeholder="Your message..."
											className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 transition-colors focus:border-indigo-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder-neutral-600"
										/>
										<button
											type="submit"
											className="rounded-xl bg-black px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
										>
											{sent ? "✓" : "Sign"}
										</button>
									</div>
								</form>
							</div>

							{/* Messages */}
							<div className="flex flex-col gap-4 pb-24">
								{messages.map((msg) => (
									<div
										key={msg.id}
										className="rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50"
									>
										<div className="flex items-start gap-3">
											{/* Avatar */}
											<div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
												{msg.avatar}
											</div>
											<div className="flex-1">
												<div className="flex items-baseline gap-2">
													<span className="font-bluu text-sm text-neutral-800 dark:text-neutral-200">
														{msg.author}
													</span>
													<span className="font-mono text-xs text-neutral-400">
														{msg.handle}
													</span>
													<span className="ml-auto font-mono text-xs text-neutral-400">
														{msg.date}
													</span>
												</div>
												<p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
													{msg.message}
												</p>
											</div>
										</div>
									</div>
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

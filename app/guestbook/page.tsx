"use client";

import { useState } from "react";

interface Entry {
	id: number;
	name: string;
	message: string;
	date: string;
}

export default function GuestbookPage() {
	const [name, setName] = useState("");
	const [message, setMessage] = useState("");
	const [entries, setEntries] = useState<Entry[]>([
		{
			id: 1,
			name: "Alice",
			message: "Absolutely love the premium typography on your site!",
			date: "2026-05-24",
		},
		{
			id: 2,
			name: "Bob",
			message: "Turbopack makes this load in under 15ms. Incredible speed!",
			date: "2026-05-23",
		},
		{
			id: 3,
			name: "Charlie",
			message: "Best developer portfolio visual layouts I've seen in 2026.",
			date: "2026-05-22",
		},
	]);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (!name || !message) return;

		const newEntry: Entry = {
			id: Date.now(),
			name,
			message,
			date: new Date().toISOString().split("T")[0],
		};

		setEntries([newEntry, ...entries]);
		setName("");
		setMessage("");
	};

	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			<section aria-label="Guestbook Logs" className="flex flex-col gap-8">
				{/* Header */}
				<div className="flex flex-col gap-2">
					<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
						Signings
					</span>
					<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							Visitor Logs &
						</span>
						<span className="font-bluu text-5xl block tracking-wide mt-2">
							Public Guestbook
						</span>
					</h1>
					<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 leading-relaxed">
						Leave a signature, say hello, or write a comment on the portfolio
						codebase and visual layout structures.
					</p>
				</div>

				{/* Sign Form */}
				<div className="rounded-[24px] bg-white border border-black/5 p-6 dark:bg-[#111113] dark:border-white/5 shadow-sm">
					<form onSubmit={handleSubmit} className="flex flex-col gap-4">
						<span className="font-mono text-neutral-400 text-[10px] uppercase tracking-wider block">
							Write a Message
						</span>

						<div className="flex flex-col gap-1">
							<input
								type="text"
								placeholder="Your name"
								value={name}
								onChange={(e) => setName(e.target.value)}
								className="w-full rounded-[12px] border border-black/10 bg-neutral-50 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-white/5 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:text-white"
								required
							/>
						</div>

						<div className="flex flex-col gap-1">
							<textarea
								placeholder="Your message..."
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								rows={3}
								className="w-full rounded-[12px] border border-black/10 bg-neutral-50 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-white/5 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:text-white resize-none"
								required
							/>
						</div>

						<div>
							<button
								type="submit"
								className="px-5 py-2.5 rounded-full font-medium text-xs bg-black text-white hover:bg-neutral-800 transition-all dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-sm"
							>
								Sign Guestbook
							</button>
						</div>
					</form>
				</div>

				{/* Entries Feed */}
				<div className="flex flex-col gap-4">
					<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/95">
						Visitor Signs ({entries.length})
					</h3>
					<div className="flex flex-col gap-4">
						{entries.map((entry) => (
							<div
								key={entry.id}
								className="rounded-[20px] bg-white border border-black/5 p-5 dark:bg-[#111113] dark:border-white/5 shadow-sm flex flex-col gap-2"
							>
								<div className="flex items-center justify-between text-xs font-mono text-neutral-400">
									<span className="font-bluu text-neutral-800 dark:text-white/90">
										{entry.name}
									</span>
									<span>{entry.date}</span>
								</div>
								<p className="text-sm font-light text-neutral-600 dark:text-neutral-300 leading-relaxed">
									{entry.message}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}

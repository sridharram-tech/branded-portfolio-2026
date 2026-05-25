"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export default function ContactPage() {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(portfolioConfig.email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error("Failed to copy email:", err);
		}
	};

	return (
		<div className="container mx-auto px-4 max-w-2xl pt-12 md:pt-20">
			<section aria-label="Contact Section" className="flex flex-col gap-8">
				{/* Header */}
				<div className="flex flex-col gap-2">
					<span className="font-mono text-neutral-400 text-xs uppercase tracking-widest">
						Connect
					</span>
					<h1 className="text-4xl md:text-5xl font-medium tracking-tight text-neutral-900 dark:text-white leading-tight">
						<span className="font-instrument-serif italic block text-neutral-500 dark:text-neutral-400">
							Start a
						</span>
						<span className="font-bluu text-5xl block tracking-wide mt-2">
							New Conversation
						</span>
					</h1>
					<p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-2 leading-relaxed">
						Have a system architecture to design, a Tauri application to build,
						or a query about my solo-preneur services? Let's connect.
					</p>
				</div>

				{/* Copy Email Bento Wrapper */}
				<div className="rounded-[24px] bg-white border border-black/5 p-8 dark:bg-[#111113] dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center gap-6">
					<span className="font-mono text-neutral-400 text-xs uppercase tracking-wider">
						Direct Access
					</span>

					{/* Interactive Copy Button */}
					<button
						type="button"
						onClick={handleCopy}
						className="group relative flex items-center justify-center gap-2 rounded-full border border-black/10 bg-neutral-50 hover:bg-neutral-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 px-6 py-3 font-mono text-base transition-all duration-300 active:scale-[0.98] shadow-sm select-none"
					>
						<span className="size-2 rounded-full bg-green-500 animate-pulse" />
						<span className="text-neutral-800 dark:text-white/90">
							{copied ? "Copied to clipboard!" : portfolioConfig.email}
						</span>
						<svg
							className="size-4 text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors duration-200"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<title>Copy Icon</title>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"
							/>
						</svg>
					</button>

					<p className="text-xs text-neutral-400 font-light leading-relaxed max-w-xs">
						Click the pill above to copy my active email instantly to your
						clipboard, or contact me via my social handles.
					</p>
				</div>

				{/* Social Handles */}
				<div className="flex flex-col gap-4">
					<h3 className="font-bluu text-xl text-neutral-800 dark:text-white/95">
						Elsewhere on the Web
					</h3>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<a
							href={`https://${portfolioConfig.socials.github}`}
							target="_blank"
							rel="noreferrer"
							className="rounded-[20px] bg-white border border-black/5 p-4 dark:bg-[#111113] dark:border-white/5 shadow-sm text-center flex flex-col gap-1 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300"
						>
							<span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
								GitHub
							</span>
							<span className="text-sm font-medium">sridharram-tech</span>
						</a>
						<a
							href={`https://${portfolioConfig.socials.linkedin}`}
							target="_blank"
							rel="noreferrer"
							className="rounded-[20px] bg-white border border-black/5 p-4 dark:bg-[#111113] dark:border-white/5 shadow-sm text-center flex flex-col gap-1 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300"
						>
							<span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
								LinkedIn
							</span>
							<span className="text-sm font-medium">in/sridharram</span>
						</a>
						<a
							href={`https://${portfolioConfig.socials.twitter}`}
							target="_blank"
							rel="noreferrer"
							className="rounded-[20px] bg-white border border-black/5 p-4 dark:bg-[#111113] dark:border-white/5 shadow-sm text-center flex flex-col gap-1 hover:border-blue-600 dark:hover:border-blue-400 transition-all duration-300"
						>
							<span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
								Twitter
							</span>
							<span className="text-sm font-medium">@sridharram</span>
						</a>
					</div>
				</div>
			</section>
		</div>
	);
}

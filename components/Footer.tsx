import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

// ─── "OPEN TO WORK" SCROLLING MARQUEE ───────────────────────────────────────
function OpenToWorkMarquee() {
	const text = "OPEN TO WORK · ";
	const repeated = text.repeat(8);

	return (
		<div className="relative flex w-full overflow-hidden border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/50 py-3">
			<div className="flex animate-marquee whitespace-nowrap">
				{[repeated, repeated].map((chunk, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: positional marquee duplicates
						key={i}
						className="inline-block font-mono text-xs font-medium tracking-[0.3em] text-neutral-500 dark:text-neutral-400 pr-4"
					>
						{chunk}
					</span>
				))}
			</div>
		</div>
	);
}

// ─── CTA SECTION ────────────────────────────────────────────────────────────
function ContactCTA() {
	return (
		<section className="relative w-full overflow-hidden py-20 bg-neutral-900 dark:bg-[#0d0d0f]">
			<div className="container relative z-10 flex flex-col items-center gap-6 text-center">
				{/* Label */}
				<p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400">
					FROM CONCEPT TO CREATION
				</p>

				{/* Headline */}
				<h2 className="font-instrument-serif text-5xl md:text-6xl text-white">
					LET&apos;S MAKE IT HAPPEN!
				</h2>

				{/* Sub-text */}
				<p className="max-w-md text-sm text-neutral-400 leading-relaxed">
					I&apos;m available for full-time roles &amp; freelance projects. I
					thrive on crafting dynamic web applications, and delivering seamless
					user experiences.
				</p>

				{/* CTA */}
				<Link
					href="/contact"
					className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-black"
				>
					Get In Touch
					<svg
						fill="none"
						height="16"
						viewBox="0 0 24 24"
						width="16"
						xmlns="http://www.w3.org/2000/svg"
						className="group-hover:translate-x-0.5 transition-transform"
					>
						<path
							d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="1.5"
						/>
					</svg>
				</Link>
			</div>

			{/* Decorative glow */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
			/>
		</section>
	);
}

// ─── BIO FOOTER STRIP ───────────────────────────────────────────────────────
function BioStrip() {
	return (
		<div className="border-b border-neutral-200 dark:border-neutral-800 py-6">
			<div className="container flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
				<p className="text-sm text-neutral-600 dark:text-neutral-400">
					I&apos;m Aayush - a full-stack developer, freelancer &amp; problem
					solver. Thanks for checking out my site!
				</p>
			</div>
		</div>
	);
}

// ─── MAIN FOOTER ─────────────────────────────────────────────────────────────
export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer>
			{/* OPEN TO WORK scrolling ticker */}
			<OpenToWorkMarquee />

			{/* CTA block */}
			<ContactCTA />

			{/* Bio strip */}
			<BioStrip />

			{/* Full link columns */}
			<div className="container py-10">
				<div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
					{/* General */}
					<div>
						<p className="mb-3 font-mono text-[10px] text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
							General
						</p>
						<ul className="flex flex-col gap-2">
							{[
								{ href: "/", label: "Home" },
								{ href: "/about", label: "About" },
								{ href: "/projects", label: "Projects" },
								{ href: "/blog", label: "Blog" },
							].map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Specifics */}
					<div>
						<p className="mb-3 font-mono text-[10px] text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
							Specifics
						</p>
						<ul className="flex flex-col gap-2">
							{[
								{ href: "/guestbook", label: "Guest Book" },
								{ href: "/uses", label: "Uses" },
								{ href: "#", label: "Bucket List" },
								{ href: "#", label: "Attribution" },
								{ href: "#", label: "Book a call" },
							].map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* More */}
					<div>
						<p className="mb-3 font-mono text-[10px] text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
							More
						</p>
						<ul className="flex flex-col gap-2">
							{[
								{ href: "#", label: "Book a call" },
								{ href: "#", label: "RSS" },
							].map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Links */}
					<div>
						<p className="mb-3 font-mono text-[10px] text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
							Links
						</p>
						<ul className="flex flex-col gap-2">
							{[
								{ href: "#", label: "Privacy" },
								{ href: "#", label: "Terms" },
							].map((link) => (
								<li key={link.label}>
									<Link
										href={link.href}
										className="text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Copyright row */}
				<div className="mt-10 flex flex-col gap-2 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
					<p className="text-xs text-neutral-400 dark:text-neutral-500">
						© {year} {portfolioConfig.name} . All rights reserved
					</p>
					<div className="flex items-center gap-4">
						<Link
							href="#"
							className="text-xs text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300 transition-colors"
						>
							Privacy Policy
						</Link>
						<Link
							href="#"
							className="text-xs text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300 transition-colors"
						>
							Terms of Use
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}

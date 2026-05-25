"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// ─── BRAND LOGO ───────────────────────────────────────────────────────────────
const BrandLogo = () => (
	<svg
		className="size-7.5 transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-95"
		viewBox="0 0 5350 5350"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			className="fill-black dark:fill-white"
			d="M265 4069c-70-20-71-59-4-197 29-59 78-161 109-227 32-66 85-178 119-248 77-159 167-347 236-492 29-60 81-168 115-240 34-71 79-166 100-210 21-44 62-132 93-195 30-63 101-212 157-330 240-504 311-652 373-780 35-74 101-210 145-303 90-186 96-193 186-184 58 5 76 23 124 121 341 693 462 946 462 968 0 10 3 18 8 18 4 0 17 19 29 42 27 52 229 469 288 593 23 50 88 182 143 295 55 113 165 340 245 505 80 165 188 389 241 499 53 109 103 214 112 235 18 44 11 91-17 117-20 18-41 19-303 19-281 0-281 0-344-29-110-51-132-84-347-521-106-214-303-613-437-886-135-273-251-499-257-503-19-12-39 11-73 83-17 36-85 176-151 311-66 135-134 277-152 315-18 39-65 138-105 220-82 169-166 344-250 520-153 323-181 373-230 419-73 68-112 76-369 75-119 0-229-5-246-10z"
		/>
		<path
			className="fill-black dark:fill-white"
			d="M3922 3999c-42-21-47-29-134-208-143-293-148-310-107-347 19-17 43-20 253-24 274-7 308-16 406-107 209-193 166-551-82-696-100-58-168-67-520-67-344 0-370-3-403-53-9-14-54-107-101-206-92-200-101-237-59-269 24-19 45-20 373-24 347-4 347-4 422-39 137-65 210-175 210-317 0-176-102-308-267-348-46-10-182-13-642-14-584 0-584 0-618-38-30-32-93-155-234-460-37-80-38-124-3-151 26-21 33-21 788-21 708 0 769 1 876 20 238 40 409 119 565 262 120 109 221 278 266 443 45 169 34 388-28 557-30 81-104 197-157 247-20 19-36 43-36 52 0 10 32 40 78 72 309 217 445 544 388 927-66 435-413 770-851 820-49 5-146 10-215 10-108 0-131-3-168-21z"
		/>
	</svg>
);

// ─── NAV CONFIG ───────────────────────────────────────────────────────────────
const primaryLinks = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About" },
	{ href: "/projects", label: "Work" },
	{ href: "/blog", label: "Blog" },
];

// "More" mega-menu card links (top 2 with images)
const moreCardLinks = [
	{
		href: "/guestbook",
		label: "Guestbook",
		desc: "Let me know you were here",
		img: "/images/guestbook-card.webp",
	},
	{
		href: "/bucket-list",
		label: "Bucket List",
		desc: "Things to do at least once in my life",
		img: "/images/bucket-list-card.webp",
	},
];

// "More" mega-menu icon links (right column)
const moreIconLinks = [
	{
		href: "/links",
		label: "Links",
		desc: "All my links are here",
		icon: (
			<svg viewBox="0 0 256 256" fill="currentColor" className="size-4">
				<path d="M117.17,139.17a53.28,53.28,0,0,0,75.66,0l28.29-28.28A53.31,53.31,0,0,0,145.55,35.3L131.42,49.43a8,8,0,1,0,11.31,11.31l14.14-14.13a37.31,37.31,0,0,1,52.74,52.74L181.32,127.7a37.28,37.28,0,0,1-52.74,0,8,8,0,0,0-11.41,11.47Zm21.17-22.51a8,8,0,0,0,11.32,0,37.31,37.31,0,0,1,52.74,0l28.29,28.28A37.31,37.31,0,0,1,177.95,197.7L163.82,183.57a8,8,0,1,0-11.31,11.31l14.13,14.14a53.31,53.31,0,0,0,75.37-75.37L213.72,105.37a53.28,53.28,0,0,0-75.66,0A8,8,0,0,0,138.34,116.66Z" />
			</svg>
		),
	},
	{
		href: "/uses",
		label: "Uses",
		desc: "A peek into my digital...",
		icon: (
			<svg viewBox="0 0 256 256" fill="currentColor" className="size-4">
				<path d="M221.68,90.68,181.17,50.16a23.92,23.92,0,0,0-33.94,0L50.17,147.22a24.11,24.11,0,0,0,0,33.94L90.68,221.68A23.94,23.94,0,0,0,107.64,228a24,24,0,0,0,17-7l97.06-97.06A24.11,24.11,0,0,0,221.68,90.68ZM108.79,208A8.07,8.07,0,0,1,97.34,208L56.82,167.46a8,8,0,0,1,0-11.31l65-65,51.44,51.44ZM209.94,209.94a8,8,0,0,1-11.31,0,8,8,0,1,0,0,11.31,8,8,0,0,0,11.31-11.31Z" />
			</svg>
		),
	},
	{
		href: "/attribution",
		label: "Attribution",
		desc: "Journey to create this site",
		icon: (
			<svg viewBox="0 0 256 256" fill="currentColor" className="size-4">
				<path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8V112a8,8,0,0,1-16,0V91.31l-58.35,58.34a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z" />
			</svg>
		),
	},
];

// ─── MORE MEGA DROPDOWN ───────────────────────────────────────────────────────
function MoreDropdown({ onClose }: { onClose: () => void }) {
	return (
		<div
			className="absolute left-1/2 top-full mt-2 w-[520px] -translate-x-1/2 rounded-2xl border border-neutral-200/80 bg-white/95 shadow-xl backdrop-blur-2xl dark:border-neutral-700/60 dark:bg-neutral-900/95"
			style={{ zIndex: 9999 }}
		>
			<div className="grid grid-cols-[1fr_1fr_auto] gap-0 p-2">
				{/* Image cards */}
				{moreCardLinks.map((card) => (
					<Link
						key={card.href}
						href={card.href}
						onClick={onClose}
						className="group relative m-1 overflow-hidden rounded-xl"
					>
						<div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-800">
							{/* Gradient fallback background */}
							<div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900" />
							<div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3">
								<p className="font-bluu text-base font-bold text-white">
									{card.label}
								</p>
								<p className="text-xs text-white/80 leading-snug">
									{card.desc}
								</p>
							</div>
						</div>
					</Link>
				))}

				{/* Right column icon links */}
				<div className="flex flex-col gap-1 m-1 min-w-[150px]">
					{moreIconLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							onClick={onClose}
							className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800 transition-colors"
						>
							<span className="flex size-8 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 shrink-0">
								{link.icon}
							</span>
							<div className="min-w-0">
								<p className="font-medium text-sm">{link.label}</p>
								<p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
									{link.desc}
								</p>
							</div>
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}

// ─── FLOATING NAV PILL ────────────────────────────────────────────────────────
function FloatingNav({ onOpenSearch }: { onOpenSearch: () => void }) {
	const pathname = usePathname();
	const router = useRouter();
	const [mounted, setMounted] = useState(false);
	const [moreOpen, setMoreOpen] = useState(false);
	const moreRef = useRef<HTMLLIElement>(null);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Close dropdown on outside click
	useEffect(() => {
		if (!moreOpen) return;
		function handleClick(e: MouseEvent) {
			if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
				setMoreOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, [moreOpen]);

	// Close on route change
	// biome-ignore lint/correctness/useExhaustiveDependencies: intentional — reset on route change
	useEffect(() => {
		setMoreOpen(false);
	}, [pathname]);

	return (
		<div
			className="relative flex justify-center"
			style={{
				opacity: mounted ? 1 : 0,
				transform: mounted ? "none" : "translateY(-8px)",
				transition: "opacity 0.4s ease, transform 0.4s ease",
			}}
		>
			<ul className="relative flex min-h-10 items-center justify-center gap-1 rounded-[22px] bg-white/60 px-2 py-1 shadow-[0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:bg-white/10 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
				{/* Primary links */}
				{primaryLinks.map((link) => {
					const isActive =
						link.href === "/"
							? pathname === "/"
							: pathname.startsWith(link.href);
					return (
						<li key={link.href} className="list-none">
							<Link
								href={link.href}
								className={`block rounded-[14px] px-3 py-1.5 text-sm transition-all duration-200 ${
									isActive
										? "bg-neutral-900 font-medium text-white dark:bg-white dark:text-black"
										: "font-normal text-neutral-700 hover:bg-black/5 dark:text-white/75 dark:hover:bg-white/10"
								}`}
							>
								{link.label}
							</Link>
						</li>
					);
				})}

				{/* More dropdown button */}
				<li ref={moreRef} className="relative list-none">
					<button
						type="button"
						onClick={() => setMoreOpen((v) => !v)}
						className={`flex items-center gap-1 rounded-[14px] px-3 py-1.5 text-sm transition-all duration-200 ${
							moreOpen
								? "bg-neutral-900 font-medium text-white dark:bg-white dark:text-black"
								: "font-normal text-neutral-700 hover:bg-black/5 dark:text-white/75 dark:hover:bg-white/10"
						}`}
					>
						More
						<svg
							className={`size-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
							fill="none"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M6 9l6 6 6-6"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
							/>
						</svg>
					</button>
					{moreOpen && <MoreDropdown onClose={() => setMoreOpen(false)} />}
				</li>

				{/* Book a Call */}
				<li className="list-none">
					<Link
						href="/contact"
						className={`block rounded-[14px] px-3 py-1.5 text-sm font-normal transition-all duration-200 ${
							pathname === "/contact"
								? "bg-neutral-900 font-medium text-white dark:bg-white dark:text-black"
								: "text-neutral-700 hover:bg-black/5 dark:text-white/75 dark:hover:bg-white/10"
						}`}
					>
						Book a Call
					</Link>
				</li>
			</ul>
		</div>
	);
}

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
function ThemeToggle() {
	const [isDark, setIsDark] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		setIsDark(document.documentElement.classList.contains("dark"));
	}, []);

	const toggle = () => {
		const next = !isDark;
		setIsDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	};

	if (!mounted) return null;

	return (
		<button
			type="button"
			aria-label="Toggle dark mode"
			onClick={toggle}
			className="relative flex size-9 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors duration-150 hover:bg-black/5 hover:text-neutral-900 active:scale-95 dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white"
		>
			{isDark ? (
				// Sun icon
				<svg className="size-4.5" fill="currentColor" viewBox="0 0 256 256">
					<path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
				</svg>
			) : (
				// Moon icon
				<svg className="size-4.5" fill="currentColor" viewBox="0 0 256 256">
					<path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z" />
				</svg>
			)}
		</button>
	);
}

// ─── MAIN NAVBAR ──────────────────────────────────────────────────────────────
export default function Navbar({
	onOpenSearch,
}: {
	onOpenSearch?: () => void;
}) {
	const handleSearch = onOpenSearch ?? (() => {});

	return (
		<>
			{/* Frosted top fade - behind the nav content */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed inset-x-0 top-0 z-[4999] h-28 select-none"
				style={{
					background:
						"linear-gradient(to bottom, var(--bg-fade-color, #F3F2F8) 0%, transparent 100%)",
					maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
					WebkitMaskImage:
						"linear-gradient(to bottom, black 40%, transparent 100%)",
				}}
			/>

			{/* Fixed header */}
			<header className="fixed top-2.5 z-[5000] w-full md:top-4">
				<nav className="container flex items-center py-1.5">
					{/* Logo */}
					<Link
						aria-label="Homepage"
						className="mt-0.5 mr-2 hidden shrink-0 md:block"
						href="/"
					>
						<BrandLogo />
					</Link>

					{/* Center floating pill */}
					<div className="flex-1 flex justify-center">
						<FloatingNav onOpenSearch={handleSearch} />
					</div>

					{/* Right: theme toggle + search */}
					<div className="hidden items-center gap-1 md:flex shrink-0">
						<ThemeToggle />
						<button
							aria-label="Open search (⌘K)"
							className="relative flex size-9 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors duration-150 hover:bg-black/5 hover:text-neutral-900 active:scale-95 dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white"
							type="button"
							onClick={handleSearch}
						>
							<svg
								fill="currentColor"
								viewBox="0 0 256 256"
								className="size-[18px]"
							>
								<path d="M229.66,218.34l-50.07-50.06a88.21,88.21,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
							</svg>
						</button>
					</div>
				</nav>
			</header>
		</>
	);
}

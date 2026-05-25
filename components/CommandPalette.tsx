"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface CommandItem {
	id: string;
	label: string;
	href?: string;
	external?: boolean;
	icon: React.ReactNode;
	section: "pages" | "connect";
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const icons = {
	home: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M224,115.55V208a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V168a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V115.55a16,16,0,0,1,5.17-11.78l80-75.48.11-.11a16,16,0,0,1,21.44,0,.54.54,0,0,0,.11.11l80,75.48A16,16,0,0,1,224,115.55Z" />
		</svg>
	),
	about: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8Z" />
		</svg>
	),
	projects: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40Z" />
		</svg>
	),
	blog: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,176a8,8,0,0,1,0-16h72a8,8,0,0,1,0,16Zm0-40a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Zm0-40a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z" />
		</svg>
	),
	guestbook: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M220,176a4,4,0,0,1-4,4H152a8,8,0,0,1,0-16h60.75L192,140.55a88.11,88.11,0,0,1-72.6,43.38A8,8,0,0,1,120,168a72,72,0,1,0-57.68-28.9,8,8,0,1,1-12.8,9.6A88,88,0,1,1,214.4,148.8L236,172.4A4,4,0,0,1,220,176Z" />
		</svg>
	),
	bucketList: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" />
		</svg>
	),
	bookCall: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l-.06-.13L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46Z" />
		</svg>
	),
	attribution: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H216a8,8,0,0,0,0-16H115.32l112-112A16,16,0,0,0,227.32,73.37ZM92.69,208H48V163.31l88-88L180.69,120Z" />
		</svg>
	),
	links: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M117.17,139.17a53.28,53.28,0,0,0,75.66,0l28.29-28.28A53.31,53.31,0,0,0,145.55,35.3L131.42,49.43a8,8,0,1,0,11.31,11.31l14.14-14.13a37.31,37.31,0,0,1,52.74,52.74L181.32,127.7a37.28,37.28,0,0,1-52.74,0,8,8,0,0,0-11.41,11.47Zm21.17-22.51a8,8,0,0,0,11.32,0,37.31,37.31,0,0,1,52.74,0l28.29,28.28A37.31,37.31,0,0,1,177.95,197.7L163.82,183.57a8,8,0,1,0-11.31,11.31l14.13,14.14a53.31,53.31,0,0,0,75.37-75.37L213.72,105.37a53.28,53.28,0,0,0-75.66,0A8,8,0,0,0,138.34,116.66Z" />
		</svg>
	),
	uses: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M221.68,90.68,181.17,50.16a23.92,23.92,0,0,0-33.94,0L50.17,147.22a24.11,24.11,0,0,0,0,33.94L90.68,221.68A23.94,23.94,0,0,0,107.64,228a24,24,0,0,0,17-7l97.06-97.06A24.11,24.11,0,0,0,221.68,90.68Z" />
		</svg>
	),
	github: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M208.3,75.68A59.74,59.74,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58,58,0,0,0,208.3,75.68Z" />
		</svg>
	),
	linkedin: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm-8-72a12,12,0,1,1,12-12A12,12,0,0,1,88,104Zm96,72a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z" />
		</svg>
	),
	twitter: (
		<svg viewBox="0 0 256 256" fill="currentColor" className="size-5">
			<path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29Z" />
		</svg>
	),
	externalArrow: (
		<svg
			viewBox="0 0 10 10"
			fill="none"
			className="size-3 opacity-40"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M1.004 9.166 9.337.833m0 0v8.333m0-8.333H1.004"
				stroke="currentColor"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth="1.25"
			/>
		</svg>
	),
};

// ─── COMMAND ITEMS ────────────────────────────────────────────────────────────
const pageItems: CommandItem[] = [
	{ id: "home", label: "Home", href: "/", icon: icons.home, section: "pages" },
	{
		id: "about",
		label: "About",
		href: "/about",
		icon: icons.about,
		section: "pages",
	},
	{
		id: "projects",
		label: "Projects",
		href: "/projects",
		icon: icons.projects,
		section: "pages",
	},
	{
		id: "blog",
		label: "Blog",
		href: "/blog",
		icon: icons.blog,
		section: "pages",
	},
	{
		id: "guestbook",
		label: "Guestbook",
		href: "/guestbook",
		icon: icons.guestbook,
		section: "pages",
	},
	{
		id: "bucket-list",
		label: "Bucket List",
		href: "/bucket-list",
		icon: icons.bucketList,
		section: "pages",
	},
	{
		id: "contact",
		label: "Book a call",
		href: "/contact",
		icon: icons.bookCall,
		section: "pages",
	},
	{
		id: "uses",
		label: "Uses",
		href: "/uses",
		icon: icons.uses,
		section: "pages",
	},
	{
		id: "attribution",
		label: "Attribution",
		href: "/attribution",
		icon: icons.attribution,
		section: "pages",
	},
	{
		id: "links",
		label: "Links",
		href: "/links",
		icon: icons.links,
		section: "pages",
	},
];

const connectItems: CommandItem[] = [
	{
		id: "github",
		label: "GitHub",
		href: portfolioConfig.socials.github,
		external: true,
		icon: icons.github,
		section: "connect",
	},
	{
		id: "linkedin",
		label: "LinkedIn",
		href: portfolioConfig.socials.linkedin,
		external: true,
		icon: icons.linkedin,
		section: "connect",
	},
	{
		id: "twitter",
		label: "X (Twitter)",
		href: portfolioConfig.socials.twitter,
		external: true,
		icon: icons.twitter,
		section: "connect",
	},
];

const RECENT_KEY = "cmdpalette_recent";

function getRecent(): string[] {
	try {
		return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
	} catch {
		return [];
	}
}

function addRecent(label: string) {
	const prev = getRecent().filter((r) => r !== label);
	localStorage.setItem(
		RECENT_KEY,
		JSON.stringify([label, ...prev].slice(0, 5)),
	);
}

// ─── COMMAND PALETTE ──────────────────────────────────────────────────────────
export default function CommandPalette({
	open,
	onClose,
}: {
	open: boolean;
	onClose: () => void;
}) {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const [recent, setRecent] = useState<string[]>([]);
	const [activeId, setActiveId] = useState<string | null>(null);
	const [isDark, setIsDark] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);

	// Sync dark mode state
	useEffect(() => {
		if (open) {
			setIsDark(document.documentElement.classList.contains("dark"));
			setRecent(getRecent());
			setTimeout(() => inputRef.current?.focus(), 50);
		} else {
			setQuery("");
			setActiveId(null);
		}
	}, [open]);

	// Keyboard shortcut to open
	useEffect(() => {
		function handleKeydown(e: KeyboardEvent) {
			if ((e.metaKey || e.ctrlKey) && e.key === "k") {
				e.preventDefault();
				// This is handled by the parent — but also handle Escape here
			}
			if (e.key === "Escape" && open) {
				onClose();
			}
		}
		window.addEventListener("keydown", handleKeydown);
		return () => window.removeEventListener("keydown", handleKeydown);
	}, [open, onClose]);

	const toggleDark = () => {
		const next = !isDark;
		setIsDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	};

	// Filter items based on query
	const allSearchable = [...pageItems, ...connectItems];
	const filtered = query.trim()
		? allSearchable.filter((item) =>
				item.label.toLowerCase().includes(query.toLowerCase()),
			)
		: null;

	const handleNavigate = useCallback(
		(item: CommandItem) => {
			addRecent(item.label);
			setRecent(getRecent());
			if (item.external && item.href) {
				window.open(item.href, "_blank");
			} else if (item.href) {
				router.push(item.href);
			}
			onClose();
		},
		[router, onClose],
	);

	const clearRecent = () => {
		localStorage.setItem(RECENT_KEY, "[]");
		setRecent([]);
	};

	if (!open) return null;

	return (
		<div
			className="fixed inset-0 z-[9999] flex items-start justify-center pt-[15vh] px-4"
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
		>
			{/* Backdrop */}
			<div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

			{/* Modal */}
			<div className="relative w-full max-w-[600px] rounded-2xl border border-neutral-700/50 bg-[#111113] text-white shadow-2xl overflow-hidden">
				{/* Search row */}
				<div className="flex items-center gap-3 border-b border-neutral-800 px-4 py-3">
					<svg
						className="size-5 shrink-0 text-neutral-400"
						fill="currentColor"
						viewBox="0 0 256 256"
					>
						<path d="M229.66,218.34l-50.07-50.06a88.21,88.21,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
					</svg>
					<input
						ref={inputRef}
						type="text"
						className="flex-1 bg-transparent text-base text-white placeholder:text-neutral-500 outline-none"
						placeholder="Search pages, posts, projects..."
						value={query}
						onChange={(e) => setQuery(e.target.value)}
					/>

					{/* Action buttons */}
					<div className="flex items-center gap-2 shrink-0">
						<button
							type="button"
							onClick={() => {
								addRecent("Contact");
								router.push("/contact");
								onClose();
							}}
							className="rounded-lg bg-neutral-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-700 transition-colors"
						>
							Reach out
						</button>
						<button
							type="button"
							aria-label="Toggle dark mode"
							onClick={toggleDark}
							className="flex size-8 items-center justify-center rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors"
						>
							{isDark ? (
								<svg
									className="size-4"
									fill="currentColor"
									viewBox="0 0 256 256"
								>
									<path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
								</svg>
							) : (
								<svg
									className="size-4"
									fill="currentColor"
									viewBox="0 0 256 256"
								>
									<path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23Z" />
								</svg>
							)}
						</button>
					</div>
				</div>

				{/* Scrollable body */}
				<div className="max-h-[60vh] overflow-y-auto overscroll-contain py-3">
					{/* Search results */}
					{filtered && (
						<div className="px-3">
							{filtered.length === 0 && (
								<p className="px-3 py-4 text-sm text-neutral-500 text-center">
									No results for &ldquo;{query}&rdquo;
								</p>
							)}
							{filtered.map((item) => (
								<button
									key={item.id}
									type="button"
									onClick={() => handleNavigate(item)}
									className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-200 hover:bg-neutral-800 transition-colors text-left"
								>
									<span className="flex size-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 shrink-0">
										{item.icon}
									</span>
									<span className="flex-1">{item.label}</span>
									{item.external && icons.externalArrow}
								</button>
							))}
						</div>
					)}

					{!filtered && (
						<>
							{/* Recent */}
							{recent.length > 0 && (
								<div className="mb-4 px-3">
									<div className="mb-2 flex items-center justify-between px-1">
										<span className="text-xs font-medium text-neutral-400">
											Recent
										</span>
										<button
											type="button"
											onClick={clearRecent}
											className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
										>
											Clear
										</button>
									</div>
									<div className="flex flex-wrap gap-1.5">
										{recent.map((r) => {
											const item = allSearchable.find((i) => i.label === r);
											return (
												<button
													key={r}
													type="button"
													onClick={() => item && handleNavigate(item)}
													className="rounded-full border border-dashed border-neutral-600 px-3 py-1 text-sm text-neutral-300 hover:bg-neutral-800 transition-colors"
												>
													{r}
												</button>
											);
										})}
									</div>
								</div>
							)}

							{/* Pages section */}
							<div className="mb-4 px-3">
								<div className="mb-2 px-1">
									<span className="text-xs font-medium text-neutral-400">
										Pages
									</span>
								</div>
								{/* Separator line */}
								<div className="mb-2 h-px bg-neutral-800" />
								<div className="grid grid-cols-2 gap-1">
									{pageItems.map((item) => (
										<button
											key={item.id}
											type="button"
											onClick={() => handleNavigate(item)}
											className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-neutral-200 transition-colors text-left ${
												activeId === item.id
													? "bg-neutral-700"
													: "hover:bg-neutral-800"
											}`}
											onMouseEnter={() => setActiveId(item.id)}
											onMouseLeave={() => setActiveId(null)}
										>
											<span className="flex size-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 shrink-0">
												{item.icon}
											</span>
											<span className="font-medium">{item.label}</span>
										</button>
									))}
								</div>
							</div>

							{/* Connect section */}
							<div className="px-3">
								<div className="mb-2 px-1">
									<span className="text-xs font-medium text-neutral-400">
										Connect
									</span>
								</div>
								<div className="h-px bg-neutral-800 mb-2" />
								<div className="flex gap-1">
									{connectItems.map((item) => (
										<button
											key={item.id}
											type="button"
											onClick={() => handleNavigate(item)}
											className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-neutral-200 hover:bg-neutral-800 transition-colors text-left"
										>
											<span className="flex size-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 shrink-0">
												{item.icon}
											</span>
											<span className="font-medium">{item.label}</span>
											{icons.externalArrow}
										</button>
									))}
								</div>
							</div>

							{/* Legal */}
							<div className="mt-4 border-t border-neutral-800 px-3 pt-3">
								<span className="px-1 text-xs font-medium text-neutral-400 block mb-2">
									Legal
								</span>
								<div className="flex gap-1">
									{[
										{ label: "Privacy Policy", href: "/legal/privacy" },
										{ label: "Terms of Use", href: "/legal/terms" },
									].map((link) => (
										<Link
											key={link.href}
											href={link.href}
											onClick={onClose}
											className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 transition-colors"
										>
											{link.label}
										</Link>
									))}
								</div>
							</div>
						</>
					)}
				</div>
			</div>
		</div>
	);
}

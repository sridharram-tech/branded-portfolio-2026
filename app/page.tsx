"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

// ──────────────────────────────────────────────
// WAVING HAND SVG (exact from source)
// ──────────────────────────────────────────────
const WaveHandSVG = () => (
	<svg
		aria-hidden="true"
		className="pointer-events-none absolute bottom-1 left-2 hidden size-6 group-hover:block group-hover:animate-wave"
		viewBox="0 0 36 36"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="m4.861 9.147c.94-.657 2.357-.531 3.201.166l-.968-1.407c-.779-1.111-.5-2.313.612-3.093 1.112-.777 4.263 1.312 4.263 1.312-.786-1.122-.639-2.544.483-3.331 1.122-.784 2.67-.513 3.456.611l10.42 14.72-1.328 12.875-11.083-4.042-9.667-14.333c-.793-1.129-.519-2.686.611-3.478z"
			fill="#ef9645"
		/>
		<path
			d="m2.695 17.336s-1.132-1.65.519-2.781c1.649-1.131 2.78.518 2.78.518l5.251 7.658c.181-.302.379-.6.6-.894l-7.288-10.627s-1.131-1.649.519-2.78c1.649-1.131 2.78.518 2.78.518l6.855 9.997c.255-.208.516-.417.785-.622l-7.947-11.591s-1.131-1.649.519-2.78c1.649-1.131 2.78.518 2.78.518l7.947 11.589c.292-.179.581-.334.871-.498l-7.428-10.832s-1.131-1.649.518-2.78 2.78.518 2.78.518l7.854 11.454 1.194 1.742c-4.948 3.394-5.419 9.779-2.592 13.902.565.825 1.39.26 1.39.26-3.393-4.949-2.357-10.51 2.592-13.903l-1.459-7.302s-.545-1.924 1.378-2.47c1.924-.545 2.47 1.379 2.47 1.379l1.685 5.004c.668 1.984 1.379 3.961 2.32 5.831 2.657 5.28 1.07 11.842-3.94 15.279-5.465 3.747-12.936 2.354-16.684-3.11z"
			fill="#ffdc5d"
		/>
		<g fill="#5dadec">
			<path d="m12 32.042c-4 0-8.042-4.042-8.042-8.042 0-.553-.405-1-.958-1s-1.042.447-1.042 1c0 6 4.042 10.042 10.042 10.042.553 0 1-.489 1-1.042s-.447-.958-1-.958z" />
			<path d="m7 34c-3 0-5-2-5-5 0-.553-.447-1-1-1s-1 .447-1 1c0 4 3 7 7 7 .553 0 1-.447 1-1s-.447-1-1-1zm17-32c-.552 0-1 .448-1 1s.448 1 1 1c4 0 8 3.589 8 8 0 .552.448 1 1 1s1-.448 1-1c0-5.514-4-10-10-10z" />
			<path d="m29 .042c-.552 0-1 .406-1 .958s.448 1.042 1 1.042c3 0 4.958 2.225 4.958 4.958 0 .552.489 1 1.042 1s.958-.448.958-1c0-3.837-2.958-6.958-6.958-6.958z" />
		</g>
	</svg>
);

// ──────────────────────────────────────────────
// HERO GLOW (exact from source)
// ──────────────────────────────────────────────
function HeroGlow() {
	return (
		<div className="absolute inset-x-0 bottom-0 h-56">
			<div aria-hidden="true" className="relative h-60 w-full z-19 mt-4">
				<div className="absolute bottom-0 left-1/2 z-0 -translate-x-1/2 h-[500px] w-[1200px] mask-[linear-gradient(to_right,transparent,black_30%,black_70%,transparent)]">
					{/* Animated color strip */}
					<div className="absolute bottom-40 left-1/2 -translate-x-1/2 h-28 w-[800px] overflow-hidden rounded-full blur-3xl animate-hero-glow will-change-[transform,opacity]">
						<div className="h-full w-[300%] bg-[linear-gradient(90deg,#06b6d4,#7c3aed,#4f46e5,#38bdf8,#06b6d4,#7c3aed,#4f46e5,#38bdf8,#7c3aed)] animate-hero-glow-shift will-change-transform" />
					</div>
					{/* Outer ellipse */}
					<div className="absolute -right-[432px] -bottom-[753px] -left-[454px] h-[955px] rounded-[100%] bg-linear-to-b from-indigo-500/40 to-transparent dark:from-white" />
					{/* Inner ellipse with glow */}
					<div className="absolute -right-[510px] -bottom-[759px] -left-[532px] aspect-[2.346/1] h-[956px] rounded-[100%] bg-[#F3F2F8] dark:bg-black shadow-[inset_0_2px_20px_#4f46e510,0_-10px_50px_1px_#4f46e520] dark:shadow-[inset_0_2px_20px_#fff,0_-10px_50px_1px_#ffffff7d]">
						<div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_2px_30px_#4f46e530,0_-10px_60px_1px_#4f46e540] dark:shadow-[inset_0_2px_30px_#fff,0_-10px_60px_1px_#ffffffa2] animate-hero-glow-pulse will-change-[opacity]" />
					</div>
				</div>
			</div>
		</div>
	);
}

// ──────────────────────────────────────────────
// COPY EMAIL BUTTON
// ──────────────────────────────────────────────
function CopyEmailButton({ email }: { email: string }) {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		navigator.clipboard.writeText(email);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<button
			className="flex items-center gap-1.5 rounded-full px-4 py-2 font-light text-base text-black transition-colors duration-300 focus-visible:outline-none dark:text-white/75 cursor-pointer hover:text-black/60 dark:hover:text-white/90"
			type="button"
			onClick={handleCopy}
		>
			<span className="relative size-4">
				<svg
					className="absolute inset-0 transition-opacity duration-200"
					fill="currentColor"
					viewBox="0 0 256 256"
					style={{
						opacity: copied ? 0 : 1,
						transform: copied ? "scale(0.8)" : "scale(1.1)",
					}}
				>
					<path d="M216,40V168H168V88H88V40Z" opacity="0.2" />
					<path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" />
				</svg>
				{copied && (
					<svg
						className="absolute inset-0"
						fill="currentColor"
						viewBox="0 0 256 256"
					>
						<path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" />
					</svg>
				)}
			</span>
			<span className="relative grid select-none text-left">
				<span
					className={`col-start-1 row-start-1 transition-opacity duration-200 ${copied ? "opacity-0" : "opacity-100"}`}
				>
					{email}
				</span>
				{copied && (
					<span className="col-start-1 row-start-1 text-green-600 dark:text-green-400">
						Copied to clipboard
					</span>
				)}
			</span>
		</button>
	);
}

// ──────────────────────────────────────────────
// BENTO GRID CARD WRAPPER
// ──────────────────────────────────────────────
function BentoCard({
	children,
	className = "",
	href,
}: {
	children: React.ReactNode;
	className?: string;
	href?: string;
}) {
	const base =
		"group relative overflow-hidden rounded-xl bg-white transition-colors duration-300 hover:bg-white dark:bg-card/15 dark:hover:bg-card/5 ring-1 ring-border cursor-pointer";

	if (href) {
		return (
			<Link href={href} className={`${base} ${className}`}>
				{children}
				{/* Hover shimmer overlay */}
				<div className="pointer-events-none absolute inset-0 z-10 rounded-xl bg-linear-to-br from-transparent via-transparent to-indigo-400/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 dark:to-white/5" />
				{/* Arrow on hover */}
				<div className="absolute right-4 bottom-4 z-20 flex size-9 items-center justify-center rounded-2xl border-dashed bg-black/10 max-md:border dark:bg-white/10 transition-all duration-300 ease-out -translate-y-2 opacity-100 md:translate-y-0 md:opacity-0 md:group-hover:-translate-y-2 md:group-hover:opacity-100">
					<svg
						fill="none"
						height="24"
						viewBox="0 0 24 24"
						width="24"
						xmlns="http://www.w3.org/2000/svg"
						className="size-[18px] text-neutral-700 dark:text-neutral-200"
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
				</div>
			</Link>
		);
	}

	return <div className={`${base} ${className}`}>{children}</div>;
}

// ──────────────────────────────────────────────
// TECH STACK MARQUEE
// ──────────────────────────────────────────────
const techStack = [
	{ name: "React", icon: "/images/react.svg" },
	{ name: "Next.js", icon: "/images/nextjs.svg" },
	{ name: "TypeScript", icon: "/images/typescript.svg" },
	{ name: "Tailwind CSS", icon: "/images/tailwindcss.svg" },
	{ name: "Node.js", icon: "/images/nodejs.svg" },
	{ name: "MongoDB", icon: "/images/mongodb.svg" },
	{ name: "Framer Motion", icon: "/images/motion.svg" },
];

function TechStackMarquee() {
	return (
		<div className="flex overflow-hidden">
			<div className="flex animate-marquee gap-6 pr-6">
				{[
					...techStack.map((t, i) => ({ ...t, uid: `${t.name}-a${i}` })),
					...techStack.map((t, i) => ({ ...t, uid: `${t.name}-b${i}` })),
				].map((tech) => (
					<div
						key={tech.uid}
						className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
					>
						<span>{tech.name}</span>
					</div>
				))}
			</div>
		</div>
	);
}

// ──────────────────────────────────────────────
// DIAGONAL HATCH BORDER COLUMN
// ──────────────────────────────────────────────
function HatchColumn() {
	return (
		<div
			aria-hidden="true"
			className="w-full border-x bg-size-[5px_5px] [mask-image:linear-gradient(to_bottom,transparent,black_10rem)] bg-[linear-gradient(45deg,var(--color-neutral-300)_12.50%,transparent_12.50%,transparent_50%,var(--color-neutral-300)_50%,var(--color-neutral-300)_62.50%,transparent_62.50%,transparent_100%)] dark:bg-[linear-gradient(45deg,var(--color-neutral-800)_12.50%,transparent_12.50%,transparent_50%,var(--color-neutral-800)_50%,var(--color-neutral-800)_62.50%,transparent_62.50%,transparent_100%)]"
			style={{ backgroundSize: "5px 5px" }}
		/>
	);
}

// ──────────────────────────────────────────────
// USES CARD — app icons floating
// ──────────────────────────────────────────────
const usesApps = [
	{
		name: "Zed",
		src: "/uses/zed_logo.webp",
		delay: "delay-200",
		size: "size-24",
	},
	{
		name: "Claude Code",
		src: "/uses/claude_code_logo.webp",
		delay: "delay-100",
		size: "size-24",
	},
	{
		name: "Ghostty",
		src: "/uses/ghostty_logo.webp",
		delay: "delay-0",
		size: "size-28",
	},
	{
		name: "Arc",
		src: "/uses/arc_logo.webp",
		delay: "delay-100",
		size: "size-24",
	},
	{
		name: "Linear",
		src: "/uses/linear_logo.webp",
		delay: "delay-200",
		size: "size-24",
	},
];

function UsesCard() {
	return (
		<BentoCard href="/uses" className="h-72">
			<div className="size-full">
				<div className="mt-10 flex items-center justify-center gap-3 md:mt-12">
					{usesApps.map((app) => (
						<div key={app.name} className="group inline-block text-center">
							<div
								className={`rounded-[20px] border-2 p-2 transition-all duration-500 group-hover:border-indigo-400 ${app.size} ${app.delay} group-hover:-translate-y-3`}
							>
								<div className="grid h-full place-items-center rounded-xl border-2 border-[#A5AEB81F]/10 bg-[#EDEEF0] shadow-inner dark:border-[#5A5F661F]/10 dark:bg-[#1A1B1E]">
									<img
										alt={app.name}
										src={app.src}
										className="h-10 w-10 object-contain"
									/>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
			<div className="pointer-events-none z-10 flex flex-col gap-1 p-5 w-full text-center">
				<p className="font-mono text-neutral-400 text-xs uppercase">Uses</p>
				<p className="font-bluu text-lg text-neutral-700 tracking-wide dark:text-neutral-300">
					Check out my favorite tools
				</p>
			</div>
		</BentoCard>
	);
}

// ──────────────────────────────────────────────
// TESTIMONIALS SECTION
// ──────────────────────────────────────────────
function TestimonialsSection() {
	const { testimonials } = portfolioConfig;
	const scrollRef = useRef<HTMLDivElement>(null);

	return (
		<section
			className="relative w-full py-[4rem] overflow-hidden"
			id="testimonials"
		>
			<div className="container mb-10">
				<p className="font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70 mb-3">
					TESTIMONIALS
				</p>
				<h2 className="font-instrument-serif text-4xl md:text-5xl text-neutral-900 dark:text-white">
					Word on the street about me
				</h2>
			</div>

			{/* Scrollable testimonial strip */}
			<div
				ref={scrollRef}
				className="flex gap-5 overflow-x-auto scrollbar-none px-4 md:px-[calc((100vw-var(--container-5xl))/2+1rem)] pb-4"
			>
				{testimonials.map((t) => (
					<div
						key={t.id}
						className="flex-shrink-0 w-[340px] md:w-[380px] rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 flex flex-col gap-4"
					>
						<p className="font-medium text-sm text-neutral-900 dark:text-white leading-snug">
							{t.heading}
						</p>
						<p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex-1">
							&ldquo;{t.quote}&rdquo;
						</p>
						<div className="flex items-center gap-3 pt-2 border-t border-neutral-100 dark:border-neutral-800">
							<div className="flex items-center justify-center size-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-semibold text-sm flex-shrink-0">
								{t.name.charAt(0)}
							</div>
							<div>
								<p className="text-sm font-medium text-neutral-900 dark:text-white">
									{t.name}
								</p>
								<p className="text-xs text-neutral-500 dark:text-neutral-400">
									{t.role}, {t.company}
								</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

// ──────────────────────────────────────────────
// BLOG PREVIEW SECTION
// ──────────────────────────────────────────────
function BlogPreviewSection() {
	const posts = portfolioConfig.blog.slice(0, 3);

	return (
		<section className="relative w-full py-[4rem]" id="blog-preview">
			<div className="container mb-10 flex items-end justify-between">
				<div>
					<p className="font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70 mb-3">
						FROM THE DESK
					</p>
					<h2 className="font-instrument-serif text-4xl md:text-5xl text-neutral-900 dark:text-white">
						Thoughts &amp; writings
					</h2>
				</div>
				<Link
					href="/blog"
					className="hidden md:inline-flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
				>
					Read more posts
					<svg
						fill="none"
						height="16"
						viewBox="0 0 24 24"
						width="16"
						xmlns="http://www.w3.org/2000/svg"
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

			<div className="container flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800">
				{posts.map((post) => (
					<Link
						key={post.slug}
						href={`/blog/${post.slug}`}
						className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 hover:opacity-80 transition-opacity"
					>
						<div className="flex-1 min-w-0">
							<div className="flex items-center gap-3 mb-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
								<span>{post.readingTime}</span>
								<span>·</span>
								<span>{post.publishedAt}</span>
							</div>
							<h3 className="font-medium text-lg text-neutral-900 dark:text-white leading-snug mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
								{post.title}
							</h3>
							<p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
								{post.excerpt}
							</p>
						</div>
						<div className="shrink-0 flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
							<span className="hidden md:inline">Read blog post</span>
							<svg
								fill="none"
								height="20"
								viewBox="0 0 24 24"
								width="20"
								xmlns="http://www.w3.org/2000/svg"
								className="group-hover:translate-x-1 transition-transform"
							>
								<path
									d="M9.00005 6C9.00005 6 15 10.4189 15 12C15 13.5812 9 18 9 18"
									stroke="currentColor"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="1.5"
								/>
							</svg>
						</div>
					</Link>
				))}
			</div>

			<div className="container mt-8 md:hidden">
				<Link
					href="/blog"
					className="inline-flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
				>
					Read more posts
					<svg
						fill="none"
						height="16"
						viewBox="0 0 24 24"
						width="16"
						xmlns="http://www.w3.org/2000/svg"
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
		</section>
	);
}

// ──────────────────────────────────────────────
// MAIN PAGE
// ──────────────────────────────────────────────
export default function HomePage() {
	const router = useRouter();
	const [_mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	const { projects } = portfolioConfig;

	return (
		<>
			{/* ── HERO ── */}
			<section
				aria-label="Introduction"
				className="relative flex max-h-[1000px] min-h-dvh w-full flex-col items-center justify-center overflow-hidden py-[4rem]"
				id="hero-section"
			>
				{/* Background radial blob */}
				<div
					aria-hidden="true"
					className="absolute top-1/2 left-1/2 z-0 h-96 w-4xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/20 blur-3xl will-change-transform dark:bg-[#0b0218]"
				/>

				{/* Hero content */}
				<div className="container relative z-20 mx-auto mb-8 flex w-full flex-col items-center justify-center gap-y-4 md:mb-14 md:gap-y-6">
					{/* Keythm Banner */}
					<a
						className="group flex cursor-pointer items-center rounded-full border border-black/0 text-sm backdrop-blur-xs transition-colors duration-300 ease-in hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 active:scale-[0.99] lg:text-base dark:border-white/0 dark:hover:border-white/15 dark:hover:bg-white/5 animate-fadeInDown"
						href="https://keythm.com"
						referrerPolicy="no-referrer"
						rel="noreferrer"
						target="_blank"
					>
						<span className="mx-1 rounded-full bg-blue-700 px-1.5 text-white text-xs leading-relaxed">
							New
						</span>
						<span
							className="relative animate-shiny-text text-black/65 dark:text-white/90 px-1 py-0.5"
							style={{
								maskImage:
									"linear-gradient(-75deg,hsl(0 0% 0%) calc(var(--x, 100%) + 20%),transparent calc(var(--x, 100%) + 30%),hsl(0 0% 0%) calc(var(--x, 100%) + 100%))",
								WebkitMaskImage:
									"linear-gradient(-75deg,hsl(0 0% 0%) calc(var(--x, 100%) + 20%),transparent calc(var(--x, 100%) + 30%),hsl(0 0% 0%) calc(var(--x, 100%) + 100%))",
								textShadow:
									"0 0 10px rgba(255,255,255,0.3),0 0 20px rgba(255,255,255,0.2),0 0 30px rgba(255,255,255,0.1)",
							}}
						>
							Keythm — feel every keystroke
						</span>
						<svg
							fill="none"
							height="24"
							viewBox="0 0 24 24"
							width="24"
							xmlns="http://www.w3.org/2000/svg"
							className="mr-2 size-4 text-black transition-transform duration-300 ease-out group-hover:translate-x-0.5 dark:text-neutral-100/70"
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

					{/* H1 — exact from source */}
					<h1 className="w-full animate-fadeInUp text-balance fill-mode-[backwards] text-center font-instrument-serif text-4xl text-zinc-700 leading-tight [animation-delay:50ms] md:text-5xl lg:text-6xl dark:text-zinc-100">
						Code that{" "}
						<em className="bg-linear-to-b from-zinc-500 via-zinc-600 to-zinc-900 bg-clip-text text-transparent not-italic tracking-tight dark:from-zinc-700 dark:via-zinc-200 dark:to-zinc-50">
							feels
						</em>{" "}
						designed.
						<br className="block" />
						<span className="bg-linear-to-b from-zinc-500 via-zinc-600 to-zinc-900 bg-clip-text font-instrument-serif text-transparent italic tracking-tight dark:from-zinc-700 dark:via-zinc-200 dark:to-zinc-50">
							Engineering that actually ships.
						</span>
					</h1>

					{/* H2 with inline avatar */}
					<h2 className="grad-white relative z-20 flex animate-fadeInUp flex-col items-center justify-center fill-mode-[backwards] text-center font-normal text-lg tracking-tight [animation-delay:100ms] sm:flex-row sm:text-xl lg:text-2xl">
						<span className="flex items-center justify-center">
							Hello, I&apos;m Aayush Bharti
							<span className="group relative z-30">
								<span className="mx-2 inline-block w-16 cursor-pointer overflow-hidden rounded-3xl md:w-20 lg:mx-3">
									<img
										alt="Aayush Bharti — Full Stack Developer"
										draggable={false}
										src="/images/profile-wide.webp"
										className="transition-transform duration-200 ease-out hover:scale-110 group-hover:rotate-6 w-full h-auto"
									/>
								</span>
								<WaveHandSVG />
							</span>
						</span>
						<span className="leading-relaxed"> a Full Stack Developer</span>
					</h2>

					{/* CTA buttons */}
					<div className="z-10 mt-4 flex animate-fadeInUp flex-col items-center gap-4 fill-mode-[backwards] [animation-delay:150ms] sm:flex-row">
						{/* Let's Connect button */}
						<button
							type="button"
							className="group relative inline-flex w-fit cursor-pointer items-center justify-between overflow-hidden rounded-full border border-black/30 bg-black/20 py-1 pr-1 pl-3 font-medium text-base opacity-85 backdrop-blur-xs transition-all duration-400 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:border-black/50 hover:bg-black hover:opacity-100 hover:shadow-black/20 hover:shadow-lg active:scale-[0.98] dark:border-white/10 dark:bg-white/10 dark:hover:border-white/30 dark:hover:bg-white dark:hover:shadow-white/20"
							onClick={() => router.push("/contact")}
						>
							<span className="z-10 px-3 text-black transition-colors duration-450 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:text-white dark:text-white dark:group-hover:text-black">
								Let&apos;s Connect
							</span>
							<span
								aria-hidden="true"
								className="absolute inset-y-1 right-1 w-10 rounded-full bg-black transition-[width] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:w-[calc(100%-8px)] dark:bg-white"
							/>
							<span className="z-10 flex items-center justify-center overflow-hidden rounded-full bg-black p-2.5 transition-colors duration-400 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:bg-transparent dark:bg-white">
								<svg
									fill="none"
									height="24"
									viewBox="0 0 24 24"
									width="24"
									xmlns="http://www.w3.org/2000/svg"
									className="size-[18px] text-white transition-all duration-400 group-hover:translate-x-6 group-hover:opacity-0 dark:text-black ease-[cubic-bezier(0.25,0.1,0.25,1)]"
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
								<svg
									fill="none"
									height="24"
									viewBox="0 0 24 24"
									width="24"
									xmlns="http://www.w3.org/2000/svg"
									className="absolute size-[18px] -translate-x-6 text-white opacity-0 transition-all delay-75 duration-400 group-hover:translate-x-0 group-hover:opacity-100 dark:text-black ease-[cubic-bezier(0.25,0.1,0.25,1)]"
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

						{/* Copy email button */}
						<CopyEmailButton email={portfolioConfig.email} />
					</div>
				</div>

				{/* Bottom hero glow */}
				<HeroGlow />
			</section>

			{/* ── BENTO GRID ── */}
			<div className="container relative flex flex-col max-sm:px-1">
				<div className="grid flex-1 grid-cols-[12px_1fr_12px] lg:grid-cols-[32px_1fr_32px]">
					<HatchColumn />

					{/* Center content */}
					<div className="relative col-span-1 min-w-0">
						<div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-2 lg:grid-cols-3">
							{/* "What You Get" card — spans 2 cols */}
							<BentoCard className="md:col-span-2 lg:col-span-2 h-auto min-h-56 p-6 flex flex-col gap-4">
								<div>
									<p className="font-mono text-neutral-400 text-xs uppercase mb-2">
										What You Get
									</p>
									<p className="font-bluu text-lg text-neutral-700 tracking-wide dark:text-neutral-300">
										Clean code, pixel-perfect UI, deployed &amp; scaling
									</p>
								</div>
								<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-auto">
									<div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/50 p-3">
										<p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono uppercase mb-1">
											Flexible
										</p>
										<p className="text-sm text-neutral-800 dark:text-neutral-200 font-medium">
											With Timezones
										</p>
										<p className="text-xs text-neutral-500 mt-1">
											Based in India, available globally
										</p>
									</div>
									<div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/50 p-3">
										<p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono uppercase mb-1">
											Tech
										</p>
										<p className="text-sm text-neutral-800 dark:text-neutral-200 font-medium">
											Stack
										</p>
										<p className="text-xs text-neutral-500 mt-1">
											The stack behind everything I ship
										</p>
									</div>
									<div className="rounded-xl bg-neutral-50 dark:bg-neutral-800/50 p-3">
										<p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono uppercase mb-1">
											Uses
										</p>
										<p className="text-sm text-neutral-800 dark:text-neutral-200 font-medium">
											Check out
										</p>
										<p className="text-xs text-neutral-500 mt-1">
											My favorite tools
										</p>
									</div>
								</div>
							</BentoCard>

							{/* Uses card */}
							<UsesCard />

							{/* Tech Stack card */}
							<BentoCard className="md:col-span-2 lg:col-span-3 h-48 overflow-hidden">
								<div className="flex h-full flex-col justify-between p-5">
									<p className="font-mono text-neutral-400 text-xs uppercase">
										Tech Stack
									</p>
									<div>
										<p className="text-xs text-neutral-500 dark:text-neutral-400 mb-3">
											The stack behind everything I ship
										</p>
										<TechStackMarquee />
									</div>
								</div>
							</BentoCard>
						</div>
					</div>

					<HatchColumn />
				</div>
			</div>

			{/* ── PROJECTS SECTION ── */}
			<section className="relative w-full px-2 py-[4rem]" id="work">
				<h2
					className="relative z-2 mx-auto mb-[4rem] max-w-xl text-balance font-medium text-5xl tracking-tight max-sm:px-5 sm:text-5xl md:text-6xl text-center"
					style={{
						textShadow:
							"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
					}}
				>
					<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
						CASE STUDIES
					</p>
					<span className="inline-block font-instrument-serif">
						Curated{" "}
						<span className="px-1 pb-1 italic [text-shadow:none] animate-gradient-x text-colorfull animate-hero-underline">
							work
						</span>
					</span>
				</h2>

				{/* Project list — from config */}
				<div className="container flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
					{projects.map((project) => (
						<div
							key={project.id}
							className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5"
						>
							<div className="flex items-center gap-4 min-w-0 flex-1">
								<span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider shrink-0">
									{project.number}
								</span>
								<div className="h-px w-6 bg-neutral-200 dark:bg-neutral-800 shrink-0" />
								<span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider shrink-0 hidden sm:inline">
									{project.type}
								</span>
								<div className="h-px w-4 bg-neutral-200 dark:bg-neutral-800 shrink-0 hidden sm:block" />
								<Link
									href={project.liveUrl ?? `/projects#${project.id}`}
									target={project.liveUrl ? "_blank" : undefined}
									rel={project.liveUrl ? "noreferrer" : undefined}
									className="group font-bluu font-bold text-xl md:text-2xl text-neutral-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors truncate"
								>
									{project.title}
								</Link>
							</div>
							<div className="flex items-center gap-3 shrink-0">
								<div className="flex flex-wrap gap-1.5 max-w-[360px]">
									{project.tags.slice(0, 5).map((tag) => (
										<span
											key={tag}
											className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
										>
											{tag}
										</span>
									))}
									{project.tags.length > 5 && (
										<span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900">
											+{project.tags.length - 5}
										</span>
									)}
								</div>
								<span className="inline-flex w-fit items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 shrink-0">
									{project.period}
								</span>
							</div>
						</div>
					))}
				</div>

				<div className="container mt-10 text-center">
					<Link
						href="/projects"
						className="inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors font-mono uppercase tracking-wider"
					>
						See more projects
						<svg
							fill="none"
							height="16"
							viewBox="0 0 24 24"
							width="16"
							xmlns="http://www.w3.org/2000/svg"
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
			</section>

			{/* ── BLOG PREVIEW ── */}
			<BlogPreviewSection />

			{/* ── TESTIMONIALS ── */}
			<TestimonialsSection />
		</>
	);
}

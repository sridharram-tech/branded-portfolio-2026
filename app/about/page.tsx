"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

// ─── SOCIAL LINKS ────────────────────────────────────────────────────────────
const socials = [
	{
		label: "LinkedIn",
		href: portfolioConfig.socials.linkedin,
		icon: (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="currentColor"
				viewBox="0 0 256 256"
				className="size-5"
			>
				<path
					d="M224,40V216a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8H216A8,8,0,0,1,224,40Z"
					opacity="0.2"
				/>
				<path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
			</svg>
		),
	},
	{
		label: "GitHub",
		href: portfolioConfig.socials.github,
		icon: (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="currentColor"
				viewBox="0 0 256 256"
				className="size-5"
			>
				<path
					d="M208,104v8a48,48,0,0,1-48,48H136a32,32,0,0,1,32,32v40H104V192a32,32,0,0,1,32-32H112a48,48,0,0,1-48-48v-8a49.28,49.28,0,0,1,8.51-27.3A51.92,51.92,0,0,1,76,32a52,52,0,0,1,43.83,24h32.34A52,52,0,0,1,196,32a51.92,51.92,0,0,1,3.49,44.7A49.28,49.28,0,0,1,208,104Z"
					opacity="0.2"
				/>
				<path d="M208.3,75.68A59.74,59.74,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58,58,0,0,0,208.3,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.76,41.76,0,0,1,200,104Z" />
			</svg>
		),
	},
	{
		label: "X",
		href: portfolioConfig.socials.twitter,
		icon: (
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="currentColor"
				viewBox="0 0 256 256"
				className="size-5"
			>
				<path d="M208,216H160L48,40H96Z" opacity="0.2" />
				<path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
			</svg>
		),
	},
];

// ─── 3D PHOTO STACK (draggable) ──────────────────────────────────────────────
const photos = [
	{ src: "/images/image_2.webp", alt: "Coding setup" },
	{ src: "/images/image_3.webp", alt: "At the desk" },
	{ src: "/images/profile-wide.webp", alt: "Aayush Bharti" },
];

function PhotoStack() {
	const [positions, setPositions] = useState([
		{ x: -45, y: 0, rotate: 45, scale: 0.85, z: 1, brightness: 0.7 },
		{ x: 0, y: 0, rotate: 0, scale: 0.9, z: 2, brightness: 0.8 },
		{ x: 0, y: 0, rotate: 0, scale: 1, z: 3, brightness: 1 },
	]);

	const containerRef = useRef<HTMLDivElement>(null);

	const cyclePhotos = () => {
		setPositions((prev) => {
			const next = [...prev];
			const first = next.shift()!;
			next.push(first);
			return next;
		});
	};

	return (
		<div
			ref={containerRef}
			className="relative flex h-[350px] w-full max-w-[200px] cursor-grab flex-col items-center justify-center active:cursor-grabbing max-lg:mt-12 lg:h-[450px] lg:max-w-[270px]"
			onClick={cyclePhotos}
		>
			<div className="relative h-full w-full">
				{photos.map((photo, i) => {
					const pos = positions[i];
					return (
						<div
							key={photo.src}
							style={{
								position: "absolute",
								left: "50%",
								transition:
									"transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), filter 0.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
								borderRadius: "30px",
								boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
								willChange: "transform",
								transform: `translateX(calc(-50% + ${pos.x}%)) perspective(1000px) rotateY(${pos.rotate}deg) scale(${pos.scale})`,
								zIndex: pos.z,
								filter: `brightness(${pos.brightness})`,
							}}
						>
							<div className="relative aspect-[4/5] w-[220px] lg:w-[300px]">
								<img
									alt={photo.alt}
									src={photo.src}
									draggable={false}
									className="select-none rounded-3xl object-cover w-full h-full"
								/>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

// ─── DIAGONAL HATCH COLUMN ───────────────────────────────────────────────────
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

// ─── EXPERIENCE TIMELINE ─────────────────────────────────────────────────────
function ExperienceSection() {
	const { experience } = portfolioConfig;

	return (
		<section className="mt-24 mb-16" id="experience">
			<h2 className="mb-2 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
				The Experience
			</h2>
			<h3 className="mb-10 font-instrument-serif text-3xl text-neutral-900 dark:text-white">
				Experience That Brings Ideas to Life
			</h3>
			<div className="flex flex-col gap-12">
				{experience.map((job) => (
					<div key={job.id} className="flex flex-col gap-4">
						{/* Header row */}
						<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
							<div>
								<div className="flex items-center gap-2 mb-1">
									<span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
										{job.period}
									</span>
								</div>
								<div className="flex items-center gap-2">
									{job.companyUrl ? (
										<a
											href={job.companyUrl}
											target="_blank"
											rel="noreferrer"
											className="font-bluu text-xl text-neutral-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
										>
											{job.company}
										</a>
									) : (
										<span className="font-bluu text-xl text-neutral-900 dark:text-white">
											{job.company}
										</span>
									)}
									<span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
										{job.employmentType}
									</span>
								</div>
								<p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
									{job.location}
								</p>
							</div>
							<div className="shrink-0">
								<span className="font-medium text-base text-neutral-800 dark:text-neutral-200">
									{job.role}
								</span>
							</div>
						</div>

						{/* Bullets */}
						<ul className="flex flex-col gap-2 pl-4 border-l-2 border-neutral-200 dark:border-neutral-800">
							{job.bullets.map((bullet) => (
								<li
									key={bullet.slice(0, 30)}
									className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed"
								>
									{bullet}
								</li>
							))}
						</ul>

						{/* Tech chips */}
						<div className="flex flex-wrap gap-2">
							{job.technologies.map((tech) => (
								<span
									key={tech}
									className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
								>
									{tech}
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

// ─── GITHUB SECTION ──────────────────────────────────────────────────────────
function GitHubSection() {
	const { github } = portfolioConfig;

	return (
		<section
			className="mt-8 mb-16 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 p-6"
			id="open-source"
		>
			<div className="mb-6">
				<p className="font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400 mb-1">
					OPEN SOURCE
				</p>
				<h3 className="font-bluu text-xl text-neutral-900 dark:text-white">
					Code &amp; Contributions @ {github.username}
				</h3>
			</div>

			{/* Stats grid */}
			<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
				{[
					{ label: "Total", value: github.stats.commits, unit: "Commits" },
					{ label: "Followers", value: github.stats.followers, unit: "" },
					{ label: "Forks", value: github.stats.forks, unit: "" },
					{ label: "GitHub Stars", value: github.stats.stars, unit: "" },
				].map((stat) => (
					<div
						key={stat.label}
						className="flex flex-col gap-1 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 text-center"
					>
						<span className="font-bluu text-2xl text-neutral-900 dark:text-white">
							{stat.value}
						</span>
						<span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
							{stat.label} {stat.unit}
						</span>
					</div>
				))}
			</div>

			{/* Contribution graph placeholder */}
			<div className="mt-6">
				<a
					href={`https://github.com/${github.username}`}
					target="_blank"
					rel="noreferrer"
					className="inline-flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors font-mono"
				>
					View contribution graph on GitHub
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
				</a>
			</div>
		</section>
	);
}

// ─── BOTTOM BENTO ────────────────────────────────────────────────────────────
function BottomBento() {
	const quickLinks = [
		{ href: "/", label: "My Site", desc: "Explore, experiment && say hello" },
		{
			href: "/guestbook",
			label: "Guestbook",
			desc: "Let me know you were here",
		},
		{
			href: "/about",
			label: "Scrapbook",
			desc: "Collaboration Open communication, async updates, zero surprises",
		},
		{ href: "/uses", label: "Uses", desc: "Check out my favorite tools" },
	];

	return (
		<div className="mt-8 mb-16 grid grid-cols-2 sm:grid-cols-4 gap-3">
			{quickLinks.map((link) => (
				<Link
					key={link.href + link.label}
					href={link.href}
					className="group flex flex-col gap-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
				>
					<p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
						{link.label}
					</p>
					<p className="text-sm text-neutral-700 dark:text-neutral-300 leading-snug">
						{link.desc}
					</p>
				</Link>
			))}
		</div>
	);
}

// ─── PAGE ────────────────────────────────────────────────────────────────────
export default function AboutPage() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => setVisible(true), 100);
		return () => clearTimeout(timer);
	}, []);

	return (
		<>
			{/* Paper texture header (exact from source) */}
			<div
				className="absolute inset-0 z-[-1] h-[450px] w-full overflow-hidden bg-neutral-100/70 dark:bg-neutral-950/90"
				style={{
					maskImage: "linear-gradient(rgb(0, 0, 0) 40%, rgba(0, 0, 0, 0) 100%)",
					opacity: 1,
				}}
			>
				<img
					alt="crumpled paper texture"
					src="/images/crumpled-paper.avif"
					className="pointer-events-none absolute inset-0 z-[-1] h-[450px] w-full select-none object-cover mix-blend-overlay"
				/>
			</div>

			{/* Main content with hatch columns */}
			<div className="container relative flex flex-col max-sm:px-1">
				<div className="grid flex-1 grid-cols-[12px_1fr_12px] lg:grid-cols-[32px_1fr_32px]">
					<HatchColumn />

					<div className="relative col-span-1 min-w-0 pt-36">
						<main
							className="px-4 lg:px-5"
							style={{
								opacity: visible ? 1 : 0,
								transition: "opacity 0.5s ease",
							}}
						>
							{/* H1 heading */}
							<h1
								className="relative z-2 mb-[4rem] max-w-xl font-medium text-5xl tracking-tight max-sm:px-5 sm:text-5xl md:text-6xl text-center lg:text-left mb-4! text-balance w-full mx-0"
								style={{
									textShadow:
										"0px 4px 8px rgba(255,255,255,.05),0px 8px 30px rgba(255,255,255,.20)",
								}}
							>
								<p className="mb-4 font-mono font-normal text-black/80 text-xs uppercase tracking-widest dark:text-white/70">
									More About Me
								</p>
								<span className="inline-block font-instrument-serif">
									I&apos;m Aayush, a creative{" "}
									<span className="px-1 pb-1 italic [text-shadow:none] animate-gradient-x text-colorfull animate-hero-underline">
										engineer
									</span>
								</span>
							</h1>

							{/* Bio + photo */}
							<div
								className="grid gap-8 lg:grid-cols-[1.1fr_1fr]"
								style={{
									opacity: visible ? 1 : 0,
									transform: visible ? "none" : "translateY(20px)",
									transition:
										"opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
								}}
							>
								{/* Left: bio text */}
								<div className="col-span-1 lg:mt-4">
									<div className="relative z-5 mx-auto flex max-w-[520px] flex-col gap-y-8 text-center font-light text-base text-black/80 tracking-wider lg:mx-0 lg:text-left lg:text-lg dark:text-neutral-300">
										<p>
											I&apos;m Aayush Bharti, a proactive full-stack developer
											passionate about creating dynamic web experiences. From
											frontend to backend, I thrive on solving complex problems
											with clean, efficient code. My expertise spans React,
											Next.js, and Node.js, and I&apos;m always eager to learn
											more.
										</p>
										<p>
											When I&apos;m not immersed in work, I&apos;m exploring new
											ideas and staying curious. Life&apos;s about balance, and
											I love embracing every part of it.
										</p>
										<p>
											I believe in waking up each day eager to make a
											difference!
										</p>

										{/* Social links */}
										<div className="flex gap-2 mx-auto -mt-4 w-fit -translate-x-3 lg:mx-0">
											{socials.map((s) => (
												<a
													key={s.label}
													className="inline-flex min-h-11 min-w-11 items-center justify-center p-2.5 text-neutral-900 transition-colors hover:text-neutral-700 dark:text-neutral-300 dark:hover:text-neutral-100"
													href={s.href}
													rel="noopener noreferrer"
													target="_blank"
												>
													<span className="sr-only">{s.label}</span>
													{s.icon}
												</a>
											))}
										</div>
									</div>
								</div>

								{/* Right: photo stack */}
								<div className="col-span-1 flex justify-center">
									<PhotoStack />
								</div>
							</div>

							{/* Experience Section */}
							<ExperienceSection />

							{/* GitHub Open Source Section */}
							<GitHubSection />

							{/* Bottom quick links bento */}
							<BottomBento />
						</main>
					</div>

					<HatchColumn />
				</div>
			</div>
		</>
	);
}

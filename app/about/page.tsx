"use client";

import { useEffect, useRef, useState } from "react";

// ─── SOCIAL LINKS ────────────────────────────────────────────────────────────
const socials = [
	{
		label: "LinkedIn",
		href: "https://linkedin.com/in/sridharram",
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
		href: "https://github.com/sridharram-tech",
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
		href: "https://x.com/sridharram",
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
	{ src: "/images/image_2.webp", alt: "Coding setup", zIndex: 1 },
	{ src: "/images/image_3.webp", alt: "At the desk", zIndex: 2 },
	{ src: "/images/profile-wide.webp", alt: "Sridhar Ram", zIndex: 3 },
];

function PhotoStack() {
	const [_activeIndex, _setActiveIndex] = useState(2);
	const [positions, setPositions] = useState([
		{ x: -45, y: 0, rotate: 45, scale: 0.85, z: 1, brightness: 0.7 },
		{ x: 0, y: 0, rotate: 0, scale: 0.9, z: 2, brightness: 0.8 },
		{ x: 0, y: 0, rotate: 0, scale: 1, z: 3, brightness: 1 },
	]);

	const containerRef = useRef<HTMLDivElement>(null);
	const [_isDragging, setIsDragging] = useState(false);
	const dragStart = useRef({ x: 0, y: 0 });

	const _handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
		setIsDragging(true);
		const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
		const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
		dragStart.current = { x: clientX, y: clientY };
	};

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

// ─── CAPABILITIES GRID ───────────────────────────────────────────────────────
const capabilities = [
	{
		label: "Frontend Development",
		desc: "React, Next.js, TypeScript, Tailwind CSS",
	},
	{
		label: "Backend Development",
		desc: "Node.js, Express, REST APIs, GraphQL",
	},
	{ label: "Database Design", desc: "PostgreSQL, MongoDB, Redis, Prisma ORM" },
	{ label: "Cloud & DevOps", desc: "Cloudflare, Vercel, AWS, Docker, CI/CD" },
	{ label: "Design Engineering", desc: "Figma, Motion Design, Design Systems" },
	{
		label: "Open Source",
		desc: "Contributing to and maintaining OSS projects",
	},
];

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
									I&apos;m Sridhar, a creative{" "}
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
											I&apos;m Sridhar Ram, a proactive full-stack developer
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

							{/* Capabilities section */}
							<section className="mt-24 mb-16">
								<h2 className="mb-8 font-mono text-xs text-neutral-500 uppercase tracking-widest dark:text-neutral-400">
									What I do
								</h2>
								<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
									{capabilities.map((cap) => (
										<div
											key={cap.label}
											className="rounded-xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50"
										>
											<h3 className="font-bluu text-base text-neutral-800 dark:text-neutral-200">
												{cap.label}
											</h3>
											<p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
												{cap.desc}
											</p>
										</div>
									))}
								</div>
							</section>
						</main>
					</div>

					<HatchColumn />
				</div>
			</div>
		</>
	);
}

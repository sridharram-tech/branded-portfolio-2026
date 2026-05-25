"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Exact SVG logo from aayushbharti.in source
const BrandLogo = () => (
	<svg
		className="size-7 transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-95"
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

const navLinks = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About" },
	{ href: "/projects", label: "Work" },
	{ href: "/blog", label: "Blog" },
	{ href: "/guestbook", label: "Guestbook" },
];

// Floating Pill Nav — exact match from source
function FloatingNav() {
	const pathname = usePathname();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	return (
		<div
			className="relative flex justify-center"
			style={{
				opacity: mounted ? 1 : 0,
				transform: mounted ? "none" : "translateY(-8px)",
				transition: "opacity 0.4s ease, transform 0.4s ease",
			}}
		>
			<ul className="relative flex min-h-10 items-center justify-center gap-2 rounded-[22px] bg-white/50 px-4 py-1 shadow-border backdrop-blur-2xl dark:bg-white/10">
				{navLinks.map((link) => {
					const isActive = pathname === link.href;
					return (
						<li key={link.href} className="list-none">
							<Link
								href={link.href}
								className={`block px-2 py-1.5 text-sm transition-colors duration-200 ${
									isActive
										? "font-medium text-black dark:text-white"
										: "font-normal text-neutral-700 dark:text-white/70 hover:text-black dark:hover:text-white"
								}`}
							>
								{link.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

// Search / Cmd+K button — exact from source
function SearchButton() {
	return (
		<button
			aria-label="Open search (⌘K)"
			className="relative hidden size-9 cursor-pointer items-center justify-center rounded-md text-neutral-700 transition-colors duration-150 hover:text-neutral-900 active:scale-95 md:inline-flex dark:text-white/85 dark:hover:text-white mt-0.5 delay-200"
			type="button"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="1em"
				height="1em"
				fill="currentColor"
				viewBox="0 0 256 256"
				className="size-6"
			>
				<path
					d="M208,76h0a28,28,0,0,1-28,28H152V76a28,28,0,0,1,28-28h0A28,28,0,0,1,208,76ZM76,48h0A28,28,0,0,0,48,76h0a28,28,0,0,0,28,28h28V76A28,28,0,0,0,76,48ZM180,152H152v28a28,28,0,0,0,28,28h0a28,28,0,0,0,28-28h0A28,28,0,0,0,180,152ZM48,180h0a28,28,0,0,0,28,28h0a28,28,0,0,0,28-28V152H76A28,28,0,0,0,48,180Z"
					opacity="0.2"
				/>
				<path d="M180,144H160V112h20a36,36,0,1,0-36-36V96H112V76a36,36,0,1,0-36,36H96v32H76a36,36,0,1,0,36,36V160h32v20a36,36,0,1,0,36-36ZM160,76a20,20,0,1,1,20,20H160ZM56,76a20,20,0,0,1,40,0V96H76A20,20,0,0,1,56,76ZM96,180a20,20,0,1,1-20-20H96Zm16-68h32v32H112Zm68,88a20,20,0,0,1-20-20V160h20a20,20,0,0,1,0,40Z" />
			</svg>
		</button>
	);
}

export default function Navbar() {
	return (
		<>
			{/* Frosted top blur bar — exact from source */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed left-0 z-40 w-full select-none from-transparent to-[#f5f4f330] dark:to-black/80 bg-linear-to-t"
				style={{
					top: 0,
					height: "150px",
					maskImage: "linear-gradient(to bottom, black 50%, transparent)",
					WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent)",
					backdropFilter: "blur(5px)",
					WebkitBackdropFilter: "blur(5px)",
					userSelect: "none",
					WebkitUserSelect: "none",
				}}
			/>

			{/* Fixed header */}
			<header className="fixed top-2.5 z-[5000] w-full md:top-4">
				<nav className="container flex items-start py-1.5">
					{/* Logo — hidden on mobile, shown on md+ */}
					<Link
						aria-label="Homepage"
						className="mt-1.5 hidden size-8 md:block"
						href="/"
					>
						<BrandLogo />
					</Link>

					{/* Center floating pill */}
					<div className="relative flex justify-center mx-auto">
						<FloatingNav />
					</div>

					{/* Search button */}
					<SearchButton />
				</nav>
			</header>
		</>
	);
}

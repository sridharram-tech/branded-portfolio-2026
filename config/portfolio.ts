export interface Project {
	id: string;
	title: string;
	description: string;
	longDescription?: string;
	image: string;
	screenshots: string[];
	tags: string[];
	githubUrl?: string;
	liveUrl?: string;
	gridSpan: string; // Tailwind grid layout spans (e.g. col-span-1 md:col-span-2)
}

export interface BlogPost {
	slug: string;
	title: string;
	publishedAt: string;
	summary: string;
	content: string; // Markdown/MDX content
}

export const portfolioConfig = {
	name: "Sridhar Ram",
	firstName: "Sridhar",
	email: "sridharram@example.com",
	socials: {
		github: "github.com/sridharram-tech",
		linkedin: "linkedin.com/in/sridharram",
		twitter: "twitter.com/sridharram",
	},
	bio: "Full-Stack Architect & Solo-preneur crafting premium Next.js systems, high-speed Tauri utilities, and optimized Cloudflare database architectures.",
	aboutText: [
		"I'm an experienced Full-Stack Architect & Solo-preneur based in India.",
		"I specialize in engineering high-fidelity, high-performance systems with Next.js, React, TypeScript, Rust, and Cloudflare Workers.",
		"My goal is to create premium user experiences that combine maximum speed, pixel-perfect layouts, and highly scalable cloud systems.",
	],
	projects: [
		{
			id: "keythm",
			title: "Keythm",
			description:
				"Custom keyboard utility built with Tauri, React & TypeScript.",
			longDescription:
				"A beautiful, premium keyboard sounds customization utility designed to run locally on macOS and Windows using Tauri, React, and TypeScript.",
			image: "/static_next/static/media/bucket-list.12v4w5g0ag.en.webp", // cached mockup
			screenshots: [],
			tags: ["Tauri", "React", "TypeScript", "Tailwind CSS"],
			gridSpan: "col-span-1 md:col-span-2",
		},
		{
			id: "nextdemy",
			title: "Nextdemy",
			description: "Complete modern LMS platform with Sanity CMS.",
			longDescription:
				"Nextdemy is an elegant, multi-tenant learning management system with course content served dynamically from Sanity CMS, using Next.js 15 SSR.",
			image: "/static_next/static/media/guestbook-thumb.01b5dms3ywz.1.webp",
			screenshots: [],
			tags: ["Next.js", "Sanity CMS", "React 19", "Tailwind CSS"],
			gridSpan: "col-span-1",
		},
		{
			id: "star-forge",
			title: "Star Forge",
			description: "Dynamic 3D universe renderer with Three.js.",
			longDescription:
				"Star Forge leverages WebGL, Three.js, and React Three Fiber to model celestial coordinate fields inside an interactive dark-mode portfolio module.",
			image: "/static_next/static/media/mac-m4-air.0gipaagn.ukts.webp",
			screenshots: [],
			tags: ["Three.js", "R3F", "WebGL", "Next.js"],
			gridSpan: "col-span-1",
		},
		{
			id: "flux-lura",
			title: "Flux Lura",
			description: "Ultra-fast distributed edge framework with WebAssembly.",
			longDescription:
				"A modern distributed edge-caching framework compiled into WebAssembly and hosted on Cloudflare Workers, handling millions of request pathways with sub-millisecond response latency.",
			image: "/static_next/static/media/aayush-wide-img.0yl2rx2w2dq~k.webp",
			screenshots: [],
			tags: ["Rust", "WebAssembly", "Cloudflare Workers"],
			gridSpan: "col-span-1 md:col-span-2",
		},
		{
			id: "snippix",
			title: "Snippix",
			description: "Code sharing and live compilation sharing suite.",
			longDescription:
				"A beautiful dark-mode Monaco editor clone designed for developers to write, save, compile, and share syntax-highlighted code snippets dynamically.",
			image: "/static_next/static/media/bucket-list.12v4w5g0ag.en.webp",
			screenshots: [],
			tags: ["Next.js", "Monaco Editor", "PostgreSQL"],
			gridSpan: "col-span-1",
		},
		{
			id: "finote",
			title: "Finote",
			description: "Premium dark-mode financial asset tracker.",
			longDescription:
				"A highly secure asset management portfolio dashboard displaying real-time currency, crypto, and stock metrics, complete with HSL custom charts and clean transaction histories.",
			image: "/static_next/static/media/guestbook-thumb.01b5dms3ywz.1.webp",
			screenshots: [],
			tags: ["Next.js", "Chart.js", "PostgreSQL"],
			gridSpan: "col-span-1",
		},
	] as Project[],
	blog: [
		{
			slug: "how-to-optimise-a-nextjs-web-app",
			title: "How to Optimise a Next.js Web App",
			publishedAt: "2026-05-10",
			summary:
				"A deep dive into Core Web Vitals, server bundle optimizations, and dynamic caching.",
			content: "# How to Optimise a Next.js Web App\n...",
		},
	],
};

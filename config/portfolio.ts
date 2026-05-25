// ─── PORTFOLIO CONFIGURATION ──────────────────────────────────────────────────
// This is the single source of truth for all portfolio content.
// Update this file to brand the app for a different person.

export interface Project {
	id: string;
	number: string; // "01", "02" ...
	type: string; // "Web App" | "Mobile App"
	title: string;
	description: string;
	period: string; // "Q2 2026"
	tags: string[];
	liveUrl?: string;
	githubUrl?: string;
}

export interface BlogPost {
	slug: string;
	title: string;
	excerpt: string;
	publishedAt: string; // "Apr 14, 2026"
	readingTime: string; // "15 min read"
	tags: string[];
	featured?: boolean;
}

export interface WorkExperience {
	id: string;
	company: string;
	companyUrl?: string;
	location: string;
	employmentType: string;
	role: string;
	period: string;
	bullets: string[];
	technologies: string[];
}

export interface Testimonial {
	id: string;
	quote: string;
	name: string;
	role: string;
	company: string;
}

export const portfolioConfig = {
	name: "Aayush Bharti",
	firstName: "Aayush",
	email: "hello@aayushbharti.in",
	title: "Developer, Freelancer & Problem Solver",
	tagline: "Full Stack Developer",
	bio: "I'm Aayush Bharti, a proactive full-stack developer passionate about creating dynamic web experiences. From frontend to backend, I thrive on solving complex problems with clean, efficient code.",
	aboutParagraphs: [
		"I'm Aayush Bharti, a proactive full-stack developer passionate about creating dynamic web experiences. From frontend to backend, I thrive on solving complex problems with clean, efficient code.",
		"My expertise spans React, Next.js, and Node.js, and I'm always eager to learn more. When I'm not immersed in work, I'm exploring new ideas and staying curious.",
		"Life's about balance, and I love embracing every part of it. I believe in waking up each day eager to make a difference!",
	],
	socials: {
		github: "https://github.com/AayushBharti",
		linkedin: "https://linkedin.com/in/aayushbharti",
		twitter: "https://x.com/aayushbharti",
	},
	github: {
		username: "AayushBharti",
		stats: {
			commits: "1947",
			followers: "341",
			forks: "82",
			stars: "584",
		},
	},

	// ─── WORK EXPERIENCE ──────────────────────────────────────────────────────
	experience: [
		{
			id: "roboto-studio",
			company: "Roboto Studio",
			companyUrl: "https://roboto.studio",
			location: "London Area, United Kingdom",
			employmentType: "Full-time · Remote",
			role: "Frontend Engineer",
			period: "Jan 2025 — Present",
			bullets: [
				"Architected Headless Systems (Sanity/Contentful): Designed reusable page-builder blocks and Data Modeling structures. Optimized GROQ queries, improving content delivery speed by 25% across 7+ production sites.",
				"AI-Native Development & AEO: Accelerated delivery using an agentic stack (Claude Code, MCP). Implemented Next.js (SSG/ISR) with a focus on Answer Engine Optimization (AEO) and SEO, boosting user engagement by 25%.",
				"Scalable Infrastructure: Managed multi-repo environments using Turborepo and TypeScript. Established type-safe standards and CLI-based automation to reduce production defects by 15%.",
				"Accessibility & Engineering Standards: Shipped WCAG 2.1 AA compliant interfaces for UK/USA clients. Managed high-velocity sprints in Linear/Agile, maintaining 99% compliance with strict international accessibility regulations.",
			],
			technologies: [
				"Next.js",
				"Sanity CMS",
				"TypeScript",
				"Model Context Protocol",
				"Data Modeling",
				"Agentic Workflows",
				"Contentful CMS",
				"TanStack Query",
				"Monorepos and Turborepo",
				"Tailwind CSS",
				"Static Site Generation (SSG) & ISR",
				"Answer Engine Optimization (AEO)",
				"SEO",
				"WCAG 2.1 compliance",
				"Agile Methodologies",
			],
		},
		{
			id: "github-oss",
			company: "GitHub",
			companyUrl: "https://github.com",
			location: "Remote",
			employmentType: "Self-employed · Remote",
			role: "Open Source Developer",
			period: "Nov 2024 — Present",
			bullets: [
				"Develop and maintain open-source repositories focused on modern web infrastructure and developer productivity, achieving significant community adoption (70+ stars on flagship projects).",
				"Engineered UI components and technical documentation for a leading React ecosystem (20K+ GitHub stars), expanding the library's collection of high-performance, accessible components.",
				"Refined component logic and TypeScript definitions, ensuring seamless integration, type-safety, and a superior developer experience (DX) for thousands of downstream users.",
				"Collaborated with global maintainers to uphold rigorous engineering standards, focusing on modern web aesthetics, optimized rendering patterns, and performance-first architecture.",
			],
			technologies: [
				"Next.js",
				"React.js",
				"Node.js",
				"TypeScript",
				"Technical Documentation",
				"Open-Source Development",
				"Git",
				"Code Review",
				"GitHub",
			],
		},
	] as WorkExperience[],

	// ─── PROJECTS ─────────────────────────────────────────────────────────────
	projects: [
		{
			id: "keythm",
			number: "01",
			type: "Web App",
			title: "Keythm",
			description:
				"Keychron meets typing test — every key has its own sound, every stat tracked",
			period: "Q2 2026",
			tags: [
				"Next.js",
				"React",
				"TypeScript",
				"Tailwind CSS",
				"Drizzle ORM",
				"Motion.dev",
				"Shadcn UI",
				"web-audio-api",
				"serwist",
				"Zod",
				"recharts",
			],
			liveUrl: "https://keythm.com",
		},
		{
			id: "nextdemy",
			number: "02",
			type: "Web App",
			title: "Nextdemy",
			description:
				"A monorepo-powered learning platform with real payments, real auth, and real content delivery",
			period: "Q4 2024",
			tags: [
				"Next.js",
				"TypeScript",
				"Tailwind CSS",
				"TanStack Query",
				"Zustand",
				"Shadcn UI",
				"Motion.dev",
				"Express.js",
				"Bun",
				"MongoDB",
				"Zod",
				"Razorpay",
				"Turborepo",
				"Docker",
			],
		},
		{
			id: "next-venture",
			number: "03",
			type: "Web App",
			title: "Next Venture",
			description:
				"A space for entrepreneurs to pitch ideas, explore others, and gain exposure with clean design",
			period: "Q1 2025",
			tags: [
				"Next.js",
				"React",
				"Sanity CMS",
				"TypeScript",
				"Better Auth",
				"GROQ",
				"sentry",
				"Markdown",
				"Tailwind CSS",
				"Motion.dev",
			],
		},
		{
			id: "finote",
			number: "04",
			type: "Mobile App",
			title: "Finote – Master Your Finances",
			description:
				"An intuitive mobile companion for organizing your digital wallets and analyzing your financial health",
			period: "Q4 2025",
			tags: [
				"react-native",
				"Expo",
				"TypeScript",
				"Firebase",
				"Zod",
				"Zustand",
				"cloudinary",
				"reanimated",
				"gifted-charts",
			],
		},
		{
			id: "starforge",
			number: "05",
			type: "Web App",
			title: "StarForge – AI SaaS Template",
			description:
				"A sleek AI SaaS landing page with a user-friendly design that enhances engagement.",
			period: "Q1 2024",
			tags: [
				"Next.js",
				"React",
				"TypeScript",
				"Tailwind CSS",
				"parallax",
				"Vercel",
			],
		},
		{
			id: "snippix",
			number: "06",
			type: "Web App",
			title: "Snippix",
			description:
				"A platform for creating and sharing code snippets with a clean and intuitive design",
			period: "Q2 2025",
			tags: [
				"Next.js",
				"React",
				"Zustand",
				"TypeScript",
				"Shadcn UI",
				"Tailwind CSS",
				"highlightjs",
				"Hotkeys Hook",
			],
		},
		{
			id: "flux-lura",
			number: "07",
			type: "Web App",
			title: "Flux Lura",
			description:
				"Effortlessly convert images, audio, and videos with a seamless and free multimedia tool!",
			period: "Q1 2025",
			tags: [
				"Next.js",
				"React",
				"FFmpeg",
				"TypeScript",
				"Shadcn UI",
				"Tailwind CSS",
				"Motion.dev",
			],
		},
		{
			id: "portfolio",
			number: "08",
			type: "Web App",
			title: "aayushbharti.in",
			description:
				"A portfolio that ships content to humans, crawlers, and LLMs from one source",
			period: "Q3 2024",
			tags: [
				"Next.js",
				"React",
				"TypeScript",
				"Tailwind CSS",
				"PostgreSQL",
				"Prisma ORM",
				"Better Auth",
				"MDX",
				"Zustand",
				"Zod",
				"Motion.dev",
				"PostHog",
				"resend",
				"Shadcn UI",
			],
		},
	] as Project[],

	// ─── BLOG POSTS ───────────────────────────────────────────────────────────
	blog: [
		{
			slug: "how-to-optimise-a-nextjs-web-app",
			title: "How to Optimise a Next.js Web App",
			excerpt:
				"Practical techniques to fix your Next.js Lighthouse score — bundle analysis, caching strategies, React Compiler, and the next.config flags nobody talks about.",
			publishedAt: "Apr 14, 2026",
			readingTime: "15 min read",
			tags: ["nextjs", "performance", "react", "web-vitals"],
			featured: true,
		},
		{
			slug: "every-tool-in-my-terminal-first-dev-setup",
			title: "Every Tool in My Terminal-First Dev Setup",
			excerpt:
				"Neovim, Wezterm, Tmux, and the rest — what survived two years of daily use and why I picked each one over the obvious alternatives.",
			publishedAt: "Oct 19, 2025",
			readingTime: "12 min read",
			tags: ["developer-tools", "terminal", "neovim", "workflow"],
		},
		{
			slug: "build-a-blog-with-nextjs-and-mdx-from-scratch",
			title: "Build a Blog with Next.js and MDX from Scratch",
			excerpt:
				"File-based content, zero database, full control. A complete walkthrough of building a statically-generated blog with Next.js, MDX, and gray-matter.",
			publishedAt: "Mar 12, 2025",
			readingTime: "11 min read",
			tags: ["nextjs", "mdx", "tutorial"],
		},
		{
			slug: "what-id-tell-myself-before-learning-to-code",
			title: "What I'd Tell Myself Before Learning to Code",
			excerpt:
				"The myths, mistakes, and mindset shifts that separate people who learn to code from people who quit. Hard-won lessons from my first two years.",
			publishedAt: "Dec 05, 2024",
			readingTime: "10 min read",
			tags: ["career", "learning", "developer-mindset"],
		},
	] as BlogPost[],

	// ─── TESTIMONIALS ─────────────────────────────────────────────────────────
	testimonials: [
		{
			id: "marcus",
			quote:
				"We'd been sitting on designs for two months because our last dev kept pushing timelines. Aayush had a staging link in 4 days and we were live in 11. The site loads in under a second and our bounce rate dropped 35% the first week. Wish we'd found him sooner.",
			name: "Marcus T.",
			role: "Marketing Director",
			company: "SaaS startup",
			heading: "Went from Figma to production in 11 days",
		},
		{
			id: "lauren",
			quote:
				"I'm not technical at all, and past devs made me feel stupid for asking questions. Aayush sent Loom walkthroughs after every milestone so I always knew exactly where things stood. When I changed my mind about the checkout flow halfway through, he didn't push back — just adjusted and shipped it better than what I originally asked for.",
			name: "Lauren K.",
			role: "Founder",
			company: "DTC skincare brand",
			heading: "Finally a developer who actually listens",
		},
		{
			id: "daniel",
			quote:
				"We hired Aayush to rebuild our marketing site on Next.js. The old WordPress site was scoring 38 on PageSpeed. His build scores 97. He set up the CMS integration so our content team can publish without touching code. Solid architecture, clean codebase — the kind of work I'd expect from a senior engineer.",
			name: "Daniel R.",
			role: "CTO",
			company: "fintech startup",
			heading: "Our Core Web Vitals went from red to green overnight",
		},
		{
			id: "james",
			quote:
				"We hired him to redesign our product pages. During the build he noticed our image pipeline was serving uncompressed files and our mobile nav was broken on Safari. Fixed both without being asked. That's the kind of developer you want — someone who cares about the whole product, not just their ticket.",
			name: "James L.",
			role: "Co-founder",
			company: "e-commerce brand",
			heading: "He caught problems we didn't even know we had",
		},
		{
			id: "sofia",
			quote:
				"We gave Aayush a mood board and some rough wireframes — honestly, they were half-baked. He came back with a prototype that was cleaner and more thoughtful than what we'd imagined. The animations feel intentional, the typography is perfect, and three clients have asked us who built it.",
			name: "Sofia M.",
			role: "Creative Director",
			company: "branding agency",
			heading: "He turned our messy brief into something beautiful",
		},
		{
			id: "ryan",
			quote:
				"First project was a simple landing page. Then he rebuilt our client portal, added a blog with headless CMS, and just finished an analytics dashboard. Every project is ahead of schedule. He's basically our dev team at this point. If you're a small agency that needs a reliable build partner, stop looking.",
			name: "Ryan H.",
			role: "Founder",
			company: "B2B agency",
			heading: "We've shipped 4 projects together now",
		},
	] as Array<{
		id: string;
		quote: string;
		name: string;
		role: string;
		company: string;
		heading: string;
	}>,

	// ─── USES ─────────────────────────────────────────────────────────────────
	uses: [
		{
			id: "hardware",
			number: "01",
			category: "Setup.",
			subtitle: "The Hardware",
			items: [
				{
					name: "MacBook Air M4",
					detail: "16GB Unified Memory • 512GB SSD Sky Blue",
				},
				{
					name: "Arzopa Z1FC",
					detail: '15.6" Portable • 1080p • USB-C 144 Hz',
				},
				{
					name: "Kreo Kast Black",
					detail: "Dynamic Microphone • XLR/USB-C XLR",
				},
			],
		},
		{
			id: "dev-env",
			number: "02",
			category: "Craft.",
			subtitle: "Dev Environment",
			items: [
				{ name: "Zed" },
				{ name: "Claude Code" },
				{ name: "Ghostty" },
				{ name: "Arc" },
				{ name: "Linear" },
				{ name: "Figma" },
				{ name: "Docker" },
				{ name: "Biome" },
				{ name: "PostHog" },
			],
		},
		{
			id: "cli",
			number: "03",
			category: "CLI.",
			subtitle: "Keyboard First",
			items: [
				{ name: "Zsh" },
				{ name: "tmux" },
				{ name: "LazyGit" },
				{ name: "Neovim" },
				{ name: "zoxide" },
				{ name: "eza" },
				{ name: "Starship" },
				{ name: "GitHub CLI" },
				{ name: "Homebrew" },
				{ name: "Git Worktrees" },
			],
		},
		{
			id: "apps",
			number: "04",
			category: "Apps.",
			subtitle: "Daily Flow",
			items: [
				{ name: "Raycast" },
				{ name: "Notion" },
				{ name: "CleanShot X" },
				{ name: "Screen Studio" },
				{ name: "1Password" },
				{ name: "Karabiner-Elements" },
				{ name: "Spotify" },
			],
		},
	],
};

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import AppShell from "@/components/AppShell";
import Footer from "@/components/Footer";

// ─── Fonts (matching aayushbharti.in exactly) ────────────────────────────────

const outfit = localFont({
	src: [
		{
			path: "../public/fonts/1b99372b3eaef0c8-s.p.0gx2haw2tmll8.woff2",
			weight: "100 900",
		},
	],
	variable: "--font-outfit",
	display: "swap",
	preload: true,
});

const instrumentSerif = localFont({
	src: [
		{
			path: "../public/fonts/7ebf22b5a21034f8-s.p.10_7676vm7pyy.woff2",
			weight: "400",
			style: "italic",
		},
	],
	variable: "--font-instrument-serif",
	display: "swap",
	preload: true,
});

const bluuNext = localFont({
	src: [
		{
			path: "../public/fonts/BluuNext Bold Webfont-s.p.0_yni1zjlxnn~.woff2",
			weight: "700",
		},
	],
	variable: "--font-bluu-next",
	display: "swap",
	preload: true,
});

const coreMono = localFont({
	src: [
		{
			path: "../public/fonts/CoreMono_Beta01Regular-s.p.08.4jtpzlsfcv.woff2",
			weight: "400",
		},
	],
	variable: "--font-core-mono",
	display: "swap",
	preload: true,
});

const eInstrument = localFont({
	src: [
		{
			path: "../public/fonts/e41d5df559864f9e-s.p.0gq7fw9.sy_5..woff2",
			weight: "400",
		},
	],
	variable: "--font-e-instrument",
	display: "swap",
});

// ─── Metadata ────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
	title: {
		default: "Aayush Bharti - Developer, Freelancer & Problem Solver",
		template: "%s | Aayush Bharti",
	},
	description:
		"Full-stack developer passionate about creating dynamic web experiences. From frontend to backend, I thrive on solving complex problems with clean, efficient code.",
	keywords: [
		"Aayush Bharti",
		"Full Stack Developer",
		"Freelancer",
		"React",
		"Next.js",
		"TypeScript",
		"Node.js",
		"Portfolio",
	],
	authors: [{ name: "Aayush Bharti" }],
	creator: "Aayush Bharti",
	metadataBase: new URL("https://aayushbharti.in"),
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://aayushbharti.in",
		title: "Aayush Bharti - Developer, Freelancer & Problem Solver",
		description:
			"Full-stack developer passionate about creating dynamic web experiences.",
		siteName: "Aayush Bharti",
	},
	twitter: {
		card: "summary_large_image",
		title: "Aayush Bharti - Developer, Freelancer & Problem Solver",
		description:
			"Full-stack developer passionate about creating dynamic web experiences.",
		creator: "@aayushbharti",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Preload woff2 fonts exactly as source does */}
				<link
					rel="preload"
					href="/fonts/1b99372b3eaef0c8-s.p.0gx2haw2tmll8.woff2"
					as="font"
					crossOrigin=""
					type="font/woff2"
				/>
				<link
					rel="preload"
					href="/fonts/7ebf22b5a21034f8-s.p.10_7676vm7pyy.woff2"
					as="font"
					crossOrigin=""
					type="font/woff2"
				/>
				<link
					rel="preload"
					href="/fonts/BluuNext%20Bold%20Webfont-s.p.0_yni1zjlxnn~.woff2"
					as="font"
					crossOrigin=""
					type="font/woff2"
				/>
				<link
					rel="preload"
					href="/fonts/CoreMono_Beta01Regular-s.p.08.4jtpzlsfcv.woff2"
					as="font"
					crossOrigin=""
					type="font/woff2"
				/>
				<link
					rel="preload"
					href="/fonts/e41d5df559864f9e-s.p.0gq7fw9.sy_5..woff2"
					as="font"
					crossOrigin=""
					type="font/woff2"
				/>
			</head>
			{/*
        Body classes exactly matching source:
        bg-[#F3F2F8] dark:bg-black relative h-full antialiased
        selection:bg-black selection:text-white
        dark:selection:bg-white dark:selection:text-black
      */}
			<body
				className={`
          relative h-full antialiased
          bg-[#F3F2F8] dark:bg-black
          selection:bg-black selection:text-white
          dark:selection:bg-white dark:selection:text-black
          ${outfit.className}
          ${instrumentSerif.variable}
          ${bluuNext.variable}
          ${coreMono.variable}
          ${eInstrument.variable}
        `}
			>
				<AppShell />
				<main>{children}</main>
				<Footer />
			</body>
		</html>
	);
}

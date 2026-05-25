import type { Metadata, Viewport } from "next";
import AppControls from "@/components/AppControls";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
	title: "Sridhar Ram | Full-Stack Architect & Solo-preneur",
	description:
		"Full-Stack Architect & Solo-preneur crafting premium Next.js systems, high-speed Tauri utilities, and optimized Cloudflare database architectures.",
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	themeColor: [
		{ media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
		{ media: "(prefers-color-scheme: light)", color: "#F3F2F8" },
	],
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark">
			<head>
				<style>{`
					html {
						scrollbar-gutter: stable !important;
					}
				`}</style>
			</head>
			<body className="relative min-h-screen bg-[#F3F2F8] text-black antialiased selection:bg-black selection:text-white dark:bg-[#0d0d0f] dark:text-white dark:selection:bg-white dark:selection:text-black outfit_9edc4f9a-module__h4ISCa__className instrument_serif_a3003299-module__pcxXmG__variable coremono_1fbee0fa-module__3mUzJW__variable bluunext_b9b1799-module__banvuW__variable">
				{/* Background Ambient Glow */}
				<div
					aria-hidden="true"
					className="pointer-events-none fixed left-0 z-40 w-full select-none from-transparent to-[#f5f4f330] dark:to-[#0d0d0f]/80 bg-linear-to-t"
					style={{ top: 0, height: "150px", WebkitUserSelect: "none" }}
				/>

				{/* Environment Protections Trigger */}
				<AppControls />

				{/* Header Nav Pill */}
				<Navbar />

				{/* Page Content Body */}
				<main className="relative pt-24 pb-12">{children}</main>

				{/* Footer Copyright */}
				<Footer />
			</body>
		</html>
	);
}

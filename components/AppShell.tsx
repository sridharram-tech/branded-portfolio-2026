"use client";

import { useEffect, useState } from "react";
import CommandPalette from "./CommandPalette";
import Navbar from "./Navbar";

// Apply the saved theme immediately on mount before React hydrates
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch(e) {}
})();
`;

export default function AppShell() {
	const [cmdOpen, setCmdOpen] = useState(false);

	// Global Cmd+K shortcut
	useEffect(() => {
		function handleKeydown(e: KeyboardEvent) {
			if ((e.metaKey || e.ctrlKey) && e.key === "k") {
				e.preventDefault();
				setCmdOpen((v) => !v);
			}
		}
		window.addEventListener("keydown", handleKeydown);
		return () => window.removeEventListener("keydown", handleKeydown);
	}, []);

	// Prevent body scroll when palette is open
	useEffect(() => {
		document.body.style.overflow = cmdOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [cmdOpen]);

	return (
		<>
			{/* Inline script to apply saved theme BEFORE paint — avoids flash */}
			{/* biome-ignore lint/security/noDangerouslySetInnerHtml: theme initialization */}
			<script dangerouslySetInnerHTML={{ __html: themeScript }} />

			<Navbar onOpenSearch={() => setCmdOpen(true)} />
			<CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
		</>
	);
}

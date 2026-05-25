"use client";

import { useEffect } from "react";

export function useEnvironmentControls() {
	useEffect(() => {
		const env = process.env.NEXT_PUBLIC_APP_ENV || "production";

		// 1. Bypass constraints completely if running on localhost
		if (env === "localhost") return;

		// 2. Disable Standard Right-Click Context Menu
		const handleContextMenu = (e: MouseEvent) => {
			e.preventDefault();
		};

		// 3. Prevent Keyboard Shortcut Auditing (Inspect, F12, view source)
		const handleKeyDown = (e: KeyboardEvent) => {
			if (
				(e.metaKey && e.altKey && e.key === "i") ||
				(e.ctrlKey && e.shiftKey && e.key === "I") ||
				(e.metaKey && e.shiftKey && e.key === "c") ||
				(e.ctrlKey && e.shiftKey && e.key === "C") ||
				(e.metaKey && e.altKey && e.key === "u") ||
				(e.ctrlKey && e.key === "u") ||
				e.key === "F12"
			) {
				e.preventDefault();
			}
		};

		document.addEventListener("contextmenu", handleContextMenu);
		document.addEventListener("keydown", handleKeyDown);

		// 4. Mount disable-devtool engine dynamically
		const script = document.createElement("script");
		script.src = "https://cdn.jsdelivr.net/npm/disable-devtool@latest";
		script.async = true;
		document.body.appendChild(script);

		return () => {
			document.removeEventListener("contextmenu", handleContextMenu);
			document.removeEventListener("keydown", handleKeyDown);
			script.remove();
		};
	}, []);
}

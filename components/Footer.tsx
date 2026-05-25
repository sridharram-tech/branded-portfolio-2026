"use client";

import { portfolioConfig } from "@/config/portfolio";

export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full border-t border-black/5 py-8 mt-12 dark:border-white/10">
			<div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4 px-4 text-sm text-neutral-500 dark:text-neutral-400">
				<div>
					<p>
						© {currentYear} {portfolioConfig.name}. All rights reserved.
					</p>
				</div>
				<div className="flex items-center gap-6">
					<a
						href={`https://${portfolioConfig.socials.github}`}
						target="_blank"
						rel="noreferrer"
						className="transition-colors duration-200 hover:text-black dark:hover:text-white"
					>
						GitHub
					</a>
					<a
						href={`https://${portfolioConfig.socials.linkedin}`}
						target="_blank"
						rel="noreferrer"
						className="transition-colors duration-200 hover:text-black dark:hover:text-white"
					>
						LinkedIn
					</a>
					<a
						href={`https://${portfolioConfig.socials.twitter}`}
						target="_blank"
						rel="noreferrer"
						className="transition-colors duration-200 hover:text-black dark:hover:text-white"
					>
						Twitter
					</a>
					<a
						href={`mailto:${portfolioConfig.email}`}
						className="transition-colors duration-200 hover:text-black dark:hover:text-white"
					>
						Email
					</a>
				</div>
			</div>
		</footer>
	);
}

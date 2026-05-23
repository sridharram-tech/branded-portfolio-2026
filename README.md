# Branded Portfolio 2026

A high-fidelity Next.js application served via `pnpm` that acts as a self-healing, locally-cached mirror of the premium personal portfolio website at `https://aayushbharti.in`.

## Core System Architecture

This repository uses a custom **self-healing dynamic proxy-cache** routing system:
1. **Dynamic Chunks & Asset Interception**: All resource requests (fonts, scripts, icons, images) are intercepted by a catch-all Next.js Route Handler (`Brand/app/[[...slug]]/route.ts`).
2. **Local Serves & Dynamic Fetching**: If an asset is found locally in the `Brand/public/` folder, it is delivered instantly. If it is missing, the server dynamically fetches it from the live production site and saves (caches) it locally inside `public/`.
3. **Flawless React Hydration**: By serving the exact precompiled server HTML matching the client-side bundles, the local server renders the portfolio page with zero React hydration errors, maintaining 100% parallax animations, smooth visual effects, and fluid client-side page transitions.

---

## Local Setup Instructions

Since sensitive folders and large scrapable templates are ignored by Git (using `.gitignore`), follow these simple steps to run the site after cloning:

### 1. Install Dependencies
Navigate into the `Brand` folder and install package dependencies using `pnpm`:
```bash
cd Brand
pnpm install
```

### 2. Download Page Templates
Run the automated fetch script once to download the absolute-path HTML templates into your local `source/` folder:
```bash
python3 fetch-routes.py
```

### 3. Launch the Server
Start the local development server:
```bash
pnpm dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser! As you navigate around, the server will dynamically fetch and cache any runtime assets (like images or dynamic JS chunks) locally.

---

## Leverage for Your Own Portfolio (Systematic Approach)

To customize this design systematically for your own context, you can explore two paths:

### Option A: HTML String Replacements (Quick Parity)
Modify the text strings (such as names, bios, project names, and social links) directly inside the downloaded HTML templates inside `Brand/source/`. The local server will load your custom content with the exact same visual animations.

### Option B: Refactoring to Custom React Components (Recommended)
You can incrementally replace the catch-all router by writing standard Next.js React pages (like `Brand/app/about/page.tsx` or `Brand/app/contact/page.tsx`) styled with modern CSS matching the pre-rendered layout. This allows you to construct a completely custom, editable codebase while adopting the premium visual grid system!

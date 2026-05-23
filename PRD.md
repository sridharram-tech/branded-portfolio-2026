# Product Requirement Document (PRD) - Branded Portfolio 2026

## 1. Executive Summary
The **Branded Portfolio 2026** is a premium, high-fidelity developer portfolio rebuilt as a modern Next.js 15 application. It is based on a precompiled mirror of the original design system from `aayushbharti.in`. The application lives entirely within the `/Brand` directory, which acts as the absolute root of the project.

This document defines the system architecture, environment configurations, core design modules, path routing mapping, and the **Incremental React Refactoring** road map.

---

## 2. Directory Mappings
To maintain a modular structure and clean isolation, all project files are kept strictly inside the `/Brand` directory.

```
/Brand
├── .env.local             # Local development environment configurations
├── .env.development       # QA / development environment configurations
├── .env.production        # Complete production deployment settings
├── .gitignore             # Root git ignore definitions
├── README.md              # Project documentation
├── package.json           # Next.js and package configuration (pnpm manager)
├── tsconfig.json          # TypeScript workspace definitions
├── next.config.ts         # Next.js build-time configurations
├── app/
│   └── [[...slug]]/
│       └── route.ts       # Smart catches-all server router & asset proxy
├── origin/                # Precompiled source mirror (scraped HTML files)
├── public/                # Cached static resources (images, fonts, dynamic JS/CSS chunks)
│   └── _next/
│       └── static/
│           └── chunks/    # Overridden static assets for layout fixes and locks
└── fetch-routes.py        # Python scraper to download HTML routes into /origin
```

---

## 3. System Architecture & catches-all Proxy
The application leverages a **Hybrid Precompiled-React catches-all Route Handler** (`app/[[...slug]]/route.ts`) to serve pages with 100% pixel-perfect fidelity.

### A. Static Asset Serving
1. **Local Lookup**: First, checks the `/public` directory. If the asset exists, serves it with appropriate content-type headers (e.g., `.woff2` as `font/woff2`, `.svg` as `image/svg+xml`).
2. **On-Demand Cache**: If missing locally, dynamically fetches the asset from `https://aayushbharti.in` on the fly, writes it to `/public` recursively to cache it, and returns the response buffer.

### B. Route Serving
1. **Image Optimization**: Intercepts `/_next/image` queries, proxies the request to the remote Next.js image optimizer, and returns the optimized WebP/PNG buffer to prevent broken overlays.
2. **HTML Page Resolution**: Resolves clean route paths (e.g. `/projects/keythm`) to matching files in `/origin/projects/keythm.html`.
3. **SPA Fallback**: Falls back to `/origin/index.html` to allow client-side hydration to recover gracefully.

---

## 4. Environment Configurations
Three environments are maintained to support robust debugging and deployment:

| Environment | Variable `NEXT_PUBLIC_APP_ENV` | Right-Click Context Menu | Developer Tools Access | Block Warning Overlay |
| :--- | :--- | :--- | :--- | :--- |
| **Localhost** | `localhost` | **Enabled** | **Allowed** | **Disabled** |
| **Development (QA)** | `development` | Disabled | Blocked | Enabled |
| **Production** | `production` | Disabled | Blocked | Enabled |

### Implementation Mechanism:
- **Server Injection**: The route handler reads the environment and injects `<script>window.__APP_ENV__ = "${process.env.NEXT_PUBLIC_APP_ENV}";</script>` inside the head.
- **Client Execution**: Client chunks parse `window.__APP_ENV__` to conditionally bypass keyboard/mouse listener restrictions.

---

## 5. Core Interface & Navigation Modules
The portfolio is styled with vanilla CSS and styled micro-animations (Framer Motion). It is organized around the following dynamic modules:

### A. Bento Curved Grid (Curated Projects)
Located at `/projects`. Contains bento-style cards featuring modern gradients, soft drop-shadows, and image frames.
- **Components**:
  - `ProjectCard`: Renders a bento grid cell with hover animations (scale `1.03`), and click transitions.
  - `ExploreBadge`: Floating circular SVG badge with spinning letter animations ("EXPLORE • DISCOVER").
- **Fixed Issues**:
  - Image optimizer proxy resolves card image `404` loads, enabling full high-res mockups.

### B. Interactive Navbar Menu
A floating pill menu at the top of all pages, centered, containing navigation links and dynamic shortcuts.
- **Fixed Issues**:
  - **Greetings Loop Fix**: Utilizes `sessionStorage` key `hasLoadedBefore` to prevent the greetings animation ("Good Morning", etc.) from re-triggering during internal page transitions.

---

## 6. Incremental React Refactoring Strategy
Rather than rewriting the entire precompiled codebase in one go, we adopt a systematic **Incremental React Refactoring** approach to maximize stability and speed:

```mermaid
graph TD
  A[Precompiled HTML /origin] --> B[Step 1: catch-all server routing & asset caching]
  B --> C[Step 2: Hydrate Navbar & Footer as custom React components]
  C --> D[Step 3: Refactor Curated Projects grid into ProjectCard.tsx]
  D --> E[Step 4: Refactor About & Blog pages using dynamic MDX]
  E --> F[Step 5: Full Next.js client-side deployment without precompiled files]
```

### Roadmap Checklist:
- [x] **Phase 0: Foundation**: Catch-all proxy, dynamic cache layer, local environments setup, screenshot fixing, navigation load loop resolution.
- [ ] **Phase 1: Shared Layout (Navbar & Footer)**: Extract standard headers/footers into global React `layout.tsx` templates while letting `origin` serve body chunks.
- [ ] **Phase 2: Bento Grid / projects**: Migrate the precompiled curated projects grid into dynamic React elements with live configuration schemas.
- [ ] **Phase 3: Blog & Articles (MDX)**: Convert static blog sub-paths into a clean Next.js MDX blog system, reading local markdown files dynamically.

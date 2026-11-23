# Next Dev Portfolio Template

Next Dev Portfolio Template (`next-dev-portfolio-template`) is a developer portfolio and project showcase template built using **Next.js 16 (App Router)**, **React 19**, and **Tailwind CSS 4**. It features a **two-axis template & color-mode system** so you can switch design languages and page layouts from config while letting visitors toggle Light and Dark mode.

---

## Features

- **React 19 & Next.js 16 (App Router):** Leverages React Server Components, static generation (`generateStaticParams`), and Turbopack dev speeds.
- **Two-Axis Template & Color Mode System (`config/themes.ts`):**
  - **Template (`activeTemplate`):** Owner-configured design language + layout shell (`precision-grid`, `digital-observatory`, `blueprint`, or your own 4th+ template).
  - **Color Mode (`defaultColorMode` + `enableModeToggle`):** Visitor-toggleable `light` / `dark` modes via `next-themes` with zero-FOUC SSR CSS and build-time WCAG 2.1 AA contrast validation.
- **Configuration-Driven Content:** Personal bio, social links, stats, tech stack, and projects live in `config/site.ts` and `config/projects.ts`.
- **Curated Home Projects + `/projects` Archive:** Displays up to `featuredProjectsLimit` (default `4`, prioritizing `featured: true` items) on the Home page and links to `/projects` for the full catalog.
- **Live VPS Telemetry Tracker:** Polls `/api/vps-status` against `VPS_TARGET_IP` to display online/offline status and latency.
- **Dynamic Project Detail Pages:** Automatically pre-renders `/projects/[slug]` for every entry in `config/projects.ts`.

---

## Quick Start

### 1. Install & Run Locally
```bash
npm install
npm run dev
```
The app starts at `http://localhost:3000`.

### 2. Configure Environment
Copy `.env.example` to `.env.local` and set your target URL for the VPS status tracker:
```bash
cp .env.example .env.local
```
```env
VPS_TARGET_IP=https://your-server-ip-or-api
```

### 3. Customizing Content & Projects
- **Site Info & Featured Limit:** Edit `config/site.ts` to update your bio, stats, tech stack, links, and `featuredProjectsLimit` (default `4`).
- **Projects Catalog:** Edit `config/projects.ts`. Mark preferred entries with `featured: true` to pin them to the Home page; all entries appear on `/projects` and generate `/projects/[slug]`.

### 4. Switching Templates & Color Modes (`config/themes.ts`)
Edit `themeConfig` in `config/themes.ts`:
```ts
export const themeConfig: ThemeConfig = {
  activeTemplate: "precision-grid", // "precision-grid" | "digital-observatory" | "blueprint"
  defaultColorMode: "system",       // "system" | "light" | "dark"
  enableModeToggle: true,           // show/hide Light/Dark toggle in Navbar
};
```
- **`precision-grid`:** Editorial hairline layout, `IBM Plex Sans/Mono`, crisp corners (`8px`/`6px`/`4px`), `VpsStatusTracker` in the hero telemetry column.
- **`digital-observatory`:** Translucent panels, pill controls, crisp hover borders, `Geist / Geist Mono`, centered hero.
- **`blueprint`:** Orthogonal drafting grid, sharp `2px` corners, `Space Grotesk / IBM Plex Mono`, inline numbered sections (`01`–`04`), compact `VpsStatusTracker` in the header bar.

### 5. Adding a New Template (4th+)
1. Append a new entry to `templates` in `config/themes.ts` with all 11 color tokens for `light` and `dark`, 4 font tokens (`--tpl-font-*`), and 3 radius tokens (`--tpl-radius-*`). Build-time `validateTemplates()` verifies token completeness and WCAG 2.1 AA contrast ratios.
2. Create `templates/<your-key>/` exporting a `TemplateModule` (`Navbar`, `Footer`, `HomeView`, `ProjectsView`, `ProjectView` — you can re-export shared `Navbar`/`Footer` from `components/layout/`).
3. Register it in `templates/registry.ts` (TypeScript enforces every `TemplateKey` has a matching module) and add its font class entry in `app/layout.tsx`.

---

## Project Structure

```text
├── app/
│   ├── api/vps-status/       # Live server telemetry endpoint
│   ├── projects/             # Full /projects archive + /projects/[slug] SSG pages
│   ├── globals.css           # Tailwind v4 @theme inline bridge + scoped template effects
│   ├── layout.tsx            # Root shell, fonts, <TemplateStyles />, active Navbar/Footer
│   └── page.tsx              # Home route delegating to active template's HomeView
├── components/
│   ├── compound/theme-toggle/# Hydration-safe Light/Dark toggle
│   ├── domain/vps-tracker/   # VpsStatusTracker client widget
│   ├── layout/               # Default Navbar, Footer, useActiveSection hook
│   ├── providers/            # Server <TemplateStyles /> + client <ThemeProvider />
│   └── ui/                   # ProjectCard & SVG icons
├── config/
│   ├── projects.ts           # Project catalog & featured flags
│   ├── site.ts               # Site metadata, stack, featuredProjectsLimit
│   └── themes.ts             # Two-axis template registry & WCAG validator
└── templates/
    ├── blueprint/            # Blueprint layout shell
    ├── digital-observatory/  # Digital Observatory layout shell
    ├── precision-grid/       # Precision Grid layout shell
    ├── registry.ts           # Typed TemplateKey -> TemplateModule registry
    └── types.ts              # TemplateModule & view prop contracts
```

---

## License
MIT — see [LICENSE](LICENSE).

---
date: 2026-11-23
status: completed
type: feat
supersedes: docs/plans/2026-09-24-001-feat-config-driven-themes-plan.md
title: feat: Two-axis template (design language + layout), color mode, and projects archive system
---

# feat: Two-axis template (design language + layout), color mode, and projects archive system

**Project:** Next Dev Portfolio Template (`next-dev-portfolio-template`)
**Supersedes:** [2026-09-24-001-feat-config-driven-themes-plan.md](./2026-09-24-001-feat-config-driven-themes-plan.md)
**Plan date:** 2026-11-23 (revised after multi-model architectural review)

---

## 1. Summary

Refactor the theme architecture into **two independent axes** while introducing a curated Home projects cap with a full `/projects` archive page:

1. **Template (`data-template="<key>"` + `templates/<key>/` module):** Owned by the site deployer in `config/themes.ts`. Defines the visual design language (Light & Dark color palettes, font families, corner radii, structural/background effects) **and** the layout/placement of shared domain and UI components (`VpsStatusTracker`, `ProjectCard`, `Navbar`, `Footer`). Designed as an extensible typed dictionary so adding a 4th, 5th, or Nth template later requires only a registry entry and a `templates/<key>/` module.
2. **Color Mode (`data-theme="light" | "dark"`):** Managed by `next-themes` with OS `prefers-color-scheme` support (`system`) and a visitor-facing Light/Dark toggle (`ThemeToggle` re-enabled in the navbar, configurable via `enableModeToggle`).
3. **Curated Projects on Home + `/projects` Archive:** Show at most `featuredProjectsLimit` (default `4`, prioritizing `featured: true` projects, with `6` placeholder projects shipped) on the landing page so the 2-column grid stays balanced and immediately demonstrates overflow into `/projects`, with a dedicated `/projects` route rendering the full catalog using the active template's design language.

Three distinct templates ship initially—each supporting both **Light** and **Dark** color modes:
- **`precision-grid`** — Hairline structure, sharp corners (`8px`/`6px`/`4px`), `IBM Plex Sans` + `IBM Plex Mono`, asymmetric 12-col hero with `VpsStatusTracker` in the telemetry column.
- **`digital-observatory`** — Glassmorphic panels (`glass-surface`, `gem-border`, `bg-orb` built with `color-mix` for both Light and Dark), pill CTAs, `Geist` + `Geist Mono`, centered hero and card-based stats/stack.
- **`blueprint`** — Technical drafting grid background, monospace telemetry header & inline section indexes (`01`–`04`), `Space Grotesk` + `IBM Plex Mono`, schematic framing with `VpsStatusTracker` in the header telemetry strip.

---

## 2. Requirements

- **R1 — Two Independent Axes:** Separate **template** selection (`activeTemplate`) from **color mode** selection (`defaultColorMode: "system" | "light" | "dark"`). Every template declares both `light` and `dark` color token sets.
- **R2 — Config as Single Source of Truth:** `config/themes.ts` owns the typed template registry (`Record<TemplateKey, TemplateDefinition>`) and `themeConfig`. Authoritative CSS rulesets render from config at SSR via a Server Component (`<TemplateStyles />`) in `<head>`, eliminating duplicated hex fallbacks in `app/globals.css`.
- **R3 — Complete Token Contract & Build-Time Validation:** Every template declares:
  - Both `light` and `dark` color maps (11 tokens): `--background`, `--foreground`, `--muted`, `--surface`, `--line`, `--line-strong`, `--primary`, `--on-primary`, `--secondary`, `--accent`, `--danger`.
  - Font tokens (4 tokens): `--tpl-font-body`, `--tpl-font-headline`, `--tpl-font-display`, `--tpl-font-code`.
  - Shape tokens (3 tokens): `--tpl-radius-card`, `--tpl-radius-button`, `--tpl-radius-badge`.
  `validateTemplates()` validates completeness and checks WCAG 2.1 AA contrast ratios across all registered templates at render/build time.
- **R4 — Owner-Owned Template, Visitor-Toggleable Color Mode:** Only `themeConfig.activeTemplate` renders for visitors (no template switcher UI). Visitors can toggle `light` ↔ `dark` via `ThemeToggle` when `themeConfig.enableModeToggle` is `true`.
- **R5 — Swappable Template Modules with Shared Hooks/Components:** Each template lives under `templates/<key>/` and exports a `TemplateModule` (`HomeView`, `ProjectsView`, `ProjectView`, `Navbar`, `Footer`), wired via `templates/registry.ts` (`Record<TemplateKey, TemplateModule>`). Shared domain/UI components (`VpsStatusTracker`, `ProjectCard`, `ThemeToggle`, `icons`) and shared hooks (`useActiveSection`) live in `components/` and adapt via semantic tokens.
- **R6 — Clean CSS Scoping Rules:**
  - Utilities used by `components/` (`.hairline*`, `.data-label`, `.data-value`) stay **global** in `app/globals.css` so shared components never break in other templates.
  - Template-exclusive utilities (`.glass-surface`, `.gem-border`, `.bg-orb`, `.hover-ambient-glow` under `[data-template="digital-observatory"]`; `.blueprint-grid` under `[data-template="blueprint"]`) are scoped to `[data-template="<key>"]`.
- **R7 — Strict Token Hygiene:** No hardcoded hex colors, no `bg-red-500` / raw Tailwind palette colors, no hardcoded `rounded-(sm|md|lg)`, and no `dark:` utilities inside `components/` or `templates/`—everything flows through semantic `@theme inline` tokens (`--color-*`, `--radius-*`, `--font-*`).
- **R8 — Curated Home Projects + `/projects` Route:** `config/site.ts` defines `featuredProjectsLimit` (default `4`, paired with `6` placeholder projects) and `Project` supports optional `featured?: boolean`. Home displays at most `featuredProjectsLimit` projects and links to `/projects` when additional projects exist (and `/projects` is always reachable for the full catalog).
- **R9 — Accessibility & Motion:** WCAG 2.1 AA (`>= 4.5:1` body & CTA text, `>= 3:1` focus rings & status graphics) across all `template × mode` combinations, and `prefers-reduced-motion` disables pulses/orbs/transitions.

---

## 3. Key Technical Decisions

- **KTD1 — Server-Rendered `<TemplateStyles />` in `<head>` + No-Flash Default Selectors:**
  `TemplateStyles` is a **Server Component** rendered inside `<head>` in `app/layout.tsx` (before `next-themes`'s inline script), keeping `config/themes.ts` out of the client JS bundle. It emits CSS rules for **all** registered templates (`< 1.5 KB` total, validating every template at build time):
  - `[data-template="<key>"]` → `--tpl-font-*`, `--tpl-radius-*`, `color-scheme: light`, and `light` color tokens (so pre-JS first paint and no-JS fallback match the active template immediately, removing the need for a duplicated hex fallback in `app/globals.css`).
  - `@media (prefers-color-scheme: dark) { [data-template="<key>"]:not([data-theme]) { color-scheme: dark; ...dark colors } }` → zero-flash OS-dark paint before `next-themes` sets `data-theme`.
  - `[data-template="<key>"][data-theme="dark"]` → `color-scheme: dark` and `dark` color tokens.
  `app/layout.tsx` stamps `data-template={themeConfig.activeTemplate}` directly onto `<html>` during SSR.
- **KTD2 — Tailwind v4 `@theme inline` + Private `--tpl-*` Variables:**
  To avoid Tailwind v4 circular variable references (`--radius-card: var(--radius-card)`), templates emit private `--tpl-font-*` and `--tpl-radius-*` custom properties, and `app/globals.css` maps them via `@theme inline`:
  - `--font-body: var(--tpl-font-body);` (and `headline`, `display`, `code`)
  - `--radius-card: var(--tpl-radius-card);` (and `button`, `badge`)
  - Plus all 11 `--color-*` mappings, explicitly fixing the existing missing `--color-line-strong: var(--line-strong);` bug and adding `--color-on-primary` and `--color-danger`.
- **KTD3 — Thin Client `ThemeProvider` (`next-themes`):**
  `ThemeProvider` (`"use client"`) wraps `NextThemesProvider` with:
  - `attribute="data-theme"`
  - `themes={["light", "dark"]}`
  - `defaultTheme={themeConfig.defaultColorMode}`
  - `enableSystem={themeConfig.defaultColorMode === "system" || themeConfig.enableModeToggle}`
  - `forcedTheme={!themeConfig.enableModeToggle && themeConfig.defaultColorMode !== "system" ? themeConfig.defaultColorMode : undefined}` (prevents stale `localStorage` from overriding an owner-pinned mode)
  - `storageKey="porto-color-mode"` (intentional rename from `"porto-theme"` so legacy stored `"blueprint"` values don't poison `data-theme`)
  - `disableTransitionOnChange`
- **KTD4 — Font Loading Without Unused Preloads:**
  `app/layout.tsx` declares `IBM_Plex_Sans`, `IBM_Plex_Mono`, `Geist`, `Geist_Mono`, and `Space_Grotesk` at module scope (omitting `weight` arrays on variable fonts `Geist`, `Geist_Mono`, `Space_Grotesk`), sets `preload: false` on non-active fonts (or attaches only the active template's `.variable` classes to `<html>`) so inactive templates never trigger unused font preloads.
- **KTD5 — Hybrid `Navbar` / `Footer` + `TemplateModule` Registry:**
  `templates/registry.ts` uses `satisfies Record<TemplateKey, TemplateModule>` where each `TemplateModule` exports `{ HomeView, ProjectsView, ProjectView, Navbar, Footer }`. Templates can re-export the shared `components/layout/Navbar` / `Footer` (which read `themeConfig.activeTemplate` and use the shared `useActiveSection()` hook) or supply a custom header/footer (e.g. Blueprint's telemetry strip) reusing `useActiveSection()` and `<ThemeToggle>`.
- **KTD6 — Hard Layout & Polling Contracts:**
  - Every `HomeView` must preserve `section[id]` values (`projects`, `about`, `stack`, `contact`) for `Navbar` scroll-spy and anchor links.
  - Enforce **one `VpsStatusTracker` instance per rendered page** (or lift polling into a shared provider if a template renders it in both header and detail views) to avoid duplicate 30s polling loops; document Blueprint's deliberate header placement vs commit `5da71cb`.
  - Never render legacy Material Symbols names from `config/site.ts` (`stats[].icon`, `techStack[].icon`) as visible text.
  - Preserve the `setTimeout(..., 0)` mount/initial-fetch pattern in `ThemeToggle` and `VpsStatusTracker` to satisfy `eslint-config-next` React 19 `react-hooks/set-state-in-effect`.

---

## 4. Architecture Overview

```mermaid
flowchart TD
    A["config/themes.ts<br/>templates: Record&lt;TemplateKey, TemplateDefinition&gt;<br/>themeConfig.activeTemplate + defaultColorMode"] -->|activeTemplate| B["app/layout.tsx (Server)<br/>html data-template=active + active font vars"]
    A -->|all templates CSS| C["TemplateStyles (Server, head)<br/>[data-template] + [data-theme=dark]"]
    A -->|colorMode config| D["ThemeProvider (Client)<br/>next-themes data-theme=light|dark"]
    A -->|activeTemplate| E["templates/registry.ts<br/>Record&lt;TemplateKey, TemplateModule&gt;"]
    E -->|Navbar, Footer| B
    E -->|HomeView| F["app/page.tsx (featured <= 6)"]
    E -->|ProjectsView| G["app/projects/page.tsx (all projects)"]
    E -->|ProjectView| H["app/projects/[slug]/page.tsx"]
    F & G & H -->|compose| I["Shared components/<br/>VpsStatusTracker, ProjectCard, ThemeToggle, useActiveSection"]
```

---

## 5. Implementation Units

### U1. Align Design Docs & Establish Two-Axis Registry (`AGENTS.md`, `PRODUCT.md`, `DESIGN.md`, `config/themes.ts`)
- **Goal:** Resolve rule conflicts up front so templates are built against accurate guardrails, and refactor `config/themes.ts` into the two-axis typed object registry.
- **Files:**
  - `AGENTS.md` (fix stale `porto-landing` path; scope Observatory-specific accent/glow rules to `digital-observatory`; keep universal WCAG AA, flat-at-rest/rarity, no-side-stripes, and reduced-motion rules)
  - `PRODUCT.md` (generalize line 18 accent description; allow subtle `linear-gradient` drafting grid lines for `blueprint` while keeping anti-cliché rules)
  - `DESIGN.md` (document the shared token contract + per-template specs for `precision-grid`, `digital-observatory` with `16px`/`1rem` cards, and `blueprint` with inline `01`–`04` indexes)
  - `config/themes.ts` (refactor; remove dead `resolvedThemeState()`, `ResolvedThemeState`, `ThemeDefinition`, `lightTheme`/`darkTheme`)
- **Token values (all 11 color tokens explicitly checked for WCAG AA):**
  - **`precision-grid`** (`IBM Plex Sans` / `IBM Plex Mono`, radii `8px` / `6px` / `4px`):
    - `light`: bg `#ffffff`, fg `#16191d`, muted `#5a646e`, surface `#f6f7f8`, line `#e3e6e9`, line-strong `#16191d`, primary `#0f62fe`, on-primary `#ffffff`, secondary `#135fd8`, accent `#198038`, danger `#da1e28`.
    - `dark`: bg `#0e1012`, fg `#e8eaec`, muted `#979faa`, surface `#171a1d`, line `#25282c`, line-strong `#e8eaec`, primary `#4589ff`, on-primary `#0e1012`, secondary `#78a9ff`, accent `#42be65`, danger `#fa4d56`.
  - **`digital-observatory`** (`Geist` / `Geist Mono`, radii `16px` / `9999px` / `9999px`):
    - `light`: bg `#ffffff`, fg `#09090b`, muted `#52525b`, surface `#f4f4f5`, line `#e4e4e7`, line-strong `#09090b`, primary `#0e7490` (`4.93:1` w/ white), on-primary `#ffffff`, secondary `#155e75`, accent `#047857` (`5.48:1`), danger `#dc2626` (`4.83:1`).
    - `dark`: bg `#09090b`, fg `#fafafa`, muted `#a1a1aa`, surface `#18181b`, line `#27272a`, line-strong `#fafafa`, primary `#22d3ee`, on-primary `#09090b`, secondary `#38bdf8`, accent `#34d399`, danger `#f87171`.
  - **`blueprint`** (`Space Grotesk` / `IBM Plex Mono`, radii `2px` / `2px` / `2px`):
    - `light`: bg `#f2f7fc`, fg `#0f2942`, muted `#3b5b7a`, surface `#e6eff8`, line `#c3d6ea`, line-strong `#0f2942`, primary `#0b4f8c`, on-primary `#ffffff`, secondary `#093f70`, accent `#117a37`, danger `#c51f29`.
    - `dark`: bg `#0d2137`, fg `#dce9f7`, muted `#8fabcb`, surface `#122a45`, line `#25415f`, line-strong `#dce9f7`, primary `#79b8ff`, on-primary `#0d2137`, secondary `#a3c9f2`, accent `#42be65`, danger `#ff757f`.
- **Validation:** `validateTemplates()` asserts all color/font/radius keys are non-empty and checks WCAG contrast ratios (`>= 4.5:1` for `foreground/background`, `muted/background`, `on-primary/primary`; `>= 3:1` for `accent/background`, `danger/background`).

### U2. Server `<TemplateStyles />`, Fonts, and Tailwind v4 Bridge (`app/layout.tsx`, `ThemeProvider.tsx`, `globals.css`)
- **Files:**
  - `components/providers/TemplateStyles.tsx` (new Server Component calling `validateTemplates()` and emitting `<style id="porto-theme-registry">`)
  - `components/providers/ThemeProvider.tsx` (simplified thin `"use client"` wrapper around `NextThemesProvider` per KTD3)
  - `app/layout.tsx` (module-scope font declarations, `data-template={themeConfig.activeTemplate}` on `<html>`, `<head><TemplateStyles /></head>`, template-aware `Navbar` & `Footer`)
  - `app/globals.css` (add `@custom-variant dark`, `--color-line-strong`, `--color-on-primary`, `--color-danger`, `@theme inline` `--font-*`/`--radius-*` → `var(--tpl-*)`, keep `.hairline*`/`.data-*` global, remove duplicated `:root`/`[data-theme]` hex fallback, add scoped `[data-template="digital-observatory"]` glass/orb/gem utilities using `color-mix` and `[data-template="blueprint"]` `.blueprint-grid`)

### U3. Token-Aware Shared Components & Shared Hook (`components/`)
- **Files:**
  - `components/layout/useActiveSection.ts` (extracted `IntersectionObserver` scroll-spy hook)
  - `components/ui/ProjectCard.tsx` (replace `rounded-lg` with `rounded-card`, add `rounded-badge` / `bg-surface` / hover token transitions, keep keyboard arrow navigation)
  - `components/domain/vps-tracker/VpsStatusTracker.tsx` (replace `rounded-md` with `rounded-badge` / `rounded-card` and `bg-red-500` with `bg-danger`; keep `setTimeout(..., 0)` pattern; support optional `variant` / `className` for header vs hero placement)
  - `components/compound/theme-toggle/ThemeToggle.tsx` (replace `rounded-md` with `rounded-button`; update JSDoc to reflect re-enabled color-mode toggling controlled by `themeConfig.enableModeToggle`)
  - `components/layout/Navbar.tsx` & `components/layout/Footer.tsx` (default shared implementations using `useActiveSection()`, `rounded-button`, `rounded-badge`, `themeConfig.enableModeToggle`, and `Projects` link routing cleanly to `/projects` or `/#projects`)

### U4. Curated Projects Config, `/projects` Archive & Template Layout Shells (`config/`, `templates/`, `app/`)
- **Files:**
  - `config/projects.ts` (add optional `featured?: boolean` to `Project`)
  - `config/site.ts` (add `featuredProjectsLimit: number` defaulting to `6`; add `getFeaturedProjects()` helper prioritizing `featured: true` and slicing to `featuredProjectsLimit`; ensure `navLinks` link appropriately)
  - `templates/types.ts` (`TemplateModule`, `HomeViewProps`, `ProjectsViewProps`, `ProjectViewProps` with documented `section[id]` contract)
  - `templates/precision-grid/` (`HomeView.tsx`, `ProjectsView.tsx`, `ProjectView.tsx`, re-exporting shared `Navbar`/`Footer`)
  - `templates/digital-observatory/` (`HomeView.tsx`, `ProjectsView.tsx`, `ProjectView.tsx`, custom `Navbar.tsx` with glass bar + cyan-dot wordmark, `Footer.tsx`)
  - `templates/blueprint/` (`HomeView.tsx`, `ProjectsView.tsx`, `ProjectView.tsx`, custom `Navbar.tsx` with coordinate/telemetry strip + `VpsStatusTracker`, `Footer.tsx`)
  - `templates/registry.ts` (`satisfies Record<TemplateKey, TemplateModule>` + `getTemplateModule()`)
  - `app/page.tsx` (passes `featuredProjects` + `totalProjectsCount` to active `HomeView`, linking to `/projects` when more projects exist or via "All projects")
  - `app/projects/page.tsx` (new static `/projects` archive page rendering all `projects` via active `ProjectsView`)
  - `app/projects/[slug]/page.tsx` (thin wrapper calling active `ProjectView`)

### U5. Docs & Full Verification (`README.md`, Build & Visual Matrix)
- **Files:**
  - `README.md` (document `activeTemplate`, `defaultColorMode`, `enableModeToggle`, `featuredProjectsLimit` + `/projects`, and step-by-step instructions to add a 4th+ template)
- **Verification:**
  - `npx tsc --noEmit`, `npm run lint`, `npm run build` pass cleanly.
  - Audit `components/` and `templates/` for zero hardcoded hex literals, zero `rounded-(sm|md|lg)`, zero raw palette colors (`red-500`, etc.), zero `dark:` utilities, and preserved `section[id]` (`projects`, `about`, `stack`, `contact`).
  - Verify runtime validation + WCAG check (`validateTemplates()`) throws clearly on missing tokens or low-contrast colors.
  - Visual & functional check across all 6 `template × mode` combinations (`precision-grid`, `digital-observatory`, `blueprint` × `light`, `dark`) across `/`, `/projects`, and `/projects/lumina-analytics`, confirming zero FOUC, working `ThemeToggle`, single `VpsStatusTracker` polling per page, and `/projects` archive routing.

---

## 6. Risks & Dependencies

- **Variable fonts & `next/font/google`:** `Geist`, `Geist_Mono`, and `Space_Grotesk` are variable fonts; verify exact import signatures and CSS variable attachment in Next.js 16 so no unused preload warnings fire.
- **Observatory `bg-orb` with `prefers-reduced-motion`:** Ensure `.bg-orb` uses low-opacity `color-mix` at rest (respecting rarity) and disables pulse animation under `prefers-reduced-motion: reduce`.
- **Single tracker per page rule:** In `blueprint` (where `Navbar` hosts `VpsStatusTracker`), `ProjectView` should omit its duplicate `VpsStatusTracker` (or both consume a shared status context) so `/api/vps-status` isn't polled twice.

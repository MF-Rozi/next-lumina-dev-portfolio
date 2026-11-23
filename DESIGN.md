---
name: Next Dev Portfolio Template
description: Developer portfolio and project showcase template with two-axis template + color-mode theming
axes:
  template:
    - precision-grid
    - digital-observatory
    - blueprint
  colorMode:
    - light
    - dark
spacing:
  container-max: "80rem"
  section-gap: "6rem"
---

# Design System: Next Dev Portfolio Template

## 1. Two-Axis Architecture

The portfolio separates **Template** (design language, typography, radii, and component placement) from **Color Mode** (`light` vs `dark`):

- **`data-template="<key>"`** (owner-configured via `themeConfig.activeTemplate` in `config/themes.ts`): stamped onto `<html>` at SSR. Selects the layout shell in `templates/<key>/` and activates template font, radius, and color rulesets rendered by `<TemplateStyles />`.
- **`data-theme="light" | "dark"`** (visitor-toggleable via `next-themes` when `themeConfig.enableModeToggle` is `true`, defaulting to `themeConfig.defaultColorMode`).

## 2. Shared Token Contract (`config/themes.ts`)

Every registered template must define **11 color tokens** for both `light` and `dark` modes, plus **4 font tokens** and **3 radius tokens** (validated at build time, including WCAG 2.1 AA contrast checks):

- **Colors:** `--background`, `--foreground`, `--muted`, `--surface`, `--line`, `--line-strong`, `--primary`, `--on-primary`, `--secondary`, `--accent`, `--danger`
- **Fonts (`--tpl-font-*` → `@theme inline` `--font-*`):** `body`, `headline`, `display`, `code`
- **Radii (`--tpl-radius-*` → `@theme inline` `--radius-*`):** `card`, `button`, `badge`

## 3. Built-In Templates

### `precision-grid`
- **Visual voice:** Editorial grid carried by `1px` hairlines (`--line`), flat surfaces, crisp corners (`card: 8px`, `button: 6px`, `badge: 4px`).
- **Typography:** `IBM Plex Sans` + `IBM Plex Mono`.
- **Palettes:** *Graphite on paper* (`#ffffff` / `#0f62fe`) and *Carbon* (`#0e1012` / `#4589ff`).
- **Layout:** Asymmetric 12-column hero with `VpsStatusTracker` + tabular stats in the right telemetry column, hairline About, bordered 4-column Stack grid, 2-column Projects grid, split Contact.

### `digital-observatory`
- **Visual voice:** Translucent glass panels (`.glass-surface` via `color-mix`), crisp `.gem-border` hover border/surface shifts (no wide glowing drop shadows or ambient orbs), `16px` (`1rem`) cards with pill buttons/badges (`9999px`).
- **Typography:** `Geist` + `Geist Mono`.
- **Palettes:** Light (`#ffffff` / Cyan 700 `#0e7490` / Emerald 700 `#047857` — AA-compliant) and Dark (`#09090b` / Cyan 400 `#22d3ee` / Emerald 400 `#34d399`).
- **Layout:** Centered hero with status pill & pill CTAs, compact 3-column metadata strip, 6-column stack grid, 2-column project cards, glass sticky navbar with dot wordmark.

### `blueprint`
- **Visual voice:** Technical drafting sheet with subtle `1px` orthogonal `.blueprint-grid` background lines, sharp architectural corners (`2px`), and monospace inline section indexes (`01`–`04` inline with headings, never tiny eyebrows).
- **Typography:** `Space Grotesk` + `IBM Plex Mono`.
- **Palettes:** Light drafting paper (`#f2f7fc` / `#0b4f8c`) and Dark blueprint (`#0d2137` / `#79b8ff`).
- **Layout:** Technical header bar hosting `VpsStatusTracker` (single instance per page), schematic spec hero with telemetry table, indexed sections (`01`–`04`), schematic stack matrix, and framed project index.

## 4. Universal Guardrails
- **WCAG 2.1 AA:** Body and CTA text `>= 4.5:1`; focus outlines and status indicators `>= 3:1`.
- **Grotesque Display Rule:** Display headings keep `letter-spacing >= -0.04em` and `text-wrap: balance`.
- **Reduced Motion:** All animations (`pulse-dot`, `bg-orb`, transitions) stop when `prefers-reduced-motion: reduce` matches.
- **No side-stripe borders, no gradient text on gradient backgrounds, no `card` radius `> 16px`.**

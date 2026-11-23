<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design Context

This project uses the **brand** register (developer portfolio and showcase) with a two-axis theme system (`data-template` for design language + layout, `data-theme` for `light` / `dark` color mode). All future UI work must align with [PRODUCT.md](./PRODUCT.md) and [DESIGN.md](./DESIGN.md).

## Core Principles
1. **Show, Don't Tell**: Let functional interactive widgets (telemetry, `VpsStatusTracker`) and precise code show capabilities rather than using promotional hyperbole.
2. **The Rarity Rule**: Saturated primary/secondary accents are restricted to `<= 10%` of any viewport. Color is reserved for focus guide rails, interactive CTAs, and status telemetry.
3. **The Flat-At-Rest Rule**: Cards and interactive controls rest flat by default; hover highlights are crisp border/surface shifts without wide glowing drop shadows or ambient backdrop orbs.
4. **The Grotesque Display Rule**: Headings must maintain letter-spacing `>= -0.04em` (never tighter) to prevent letters from touching.
5. **Strict Token Hygiene**: Components in `components/` and views in `templates/` must consume semantic CSS variables (`--color-*`, `--radius-*`, `--font-*`). No hardcoded hex colors, no raw Tailwind palette classes (`bg-red-500`, etc.), no stray `rounded-(sm|md|lg)`, and no `dark:` utilities inside `components/` or `templates/`.

## Absolute Bans
- **No side-stripe borders** (`border-left` or `border-right > 1px` as decoration on cards/lists).
- **No gradient text** combined with a gradient background (use solid colors only).
- **No over-rounded containers** (radii for containers/cards capped at `16px / 1rem`; pill radii allowed only for buttons/badges).
- **No tiny uppercase tracked eyebrows** above section headers (inline section numbers such as `01`–`04` in `blueprint` are allowed inline with the heading).

## Accessibility
- Maintain **WCAG 2.1 AA** compliance across every `template × colorMode` combination (body/CTA text contrast `>= 4.5:1`, graphics/focus rings `>= 3:1`).
- Respect motion preferences: disable pulses/orbs and fall back to instant transitions when `@media (prefers-reduced-motion: reduce)` matches.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design Context

This project uses the **brand** register (developer portfolio and showcase). All future UI work must align with the parameters in [PRODUCT.md](file:///home/mfrozi/Code/Website/js/porto-landing/PRODUCT.md) and [DESIGN.md](file:///home/mfrozi/Code/Website/js/porto-landing/DESIGN.md).

## Core Principles
1. **Show, Don't Tell**: Let functional interactive widgets (telemetry, VpsStatusTracker) and precise code show capabilities rather than using promotional hyperbole.
2. **The Rarity Rule**: Primary accents (Observatory Cyan) and secondary accents (Stratosphere Sky) are restricted to <= 10% of any viewport. Color must be reserved for focus guide rails.
3. **The Flat-At-Rest Rule**: Elements rest flat by default. Floating/ambient glows are strictly interactive hover-state responses.
4. **The Grotesque Display Rule**: Headings must maintain letter-spacing >= -0.04em (never tighter) to prevent letters from touching.

## Absolute Bans
- **No side-stripe borders** (border-left or border-right > 1px as decoration on cards/lists).
- **No gradient text** combined with a gradient background (use solid colors only).
- **No over-rounded corners** (radii for containers/cards capped at 16px / 1rem or 24px / 1.5rem for major panels; do not exceed).
- **No tiny uppercase tracked eyebrows** above section headers.

## Accessibility
- Maintain **WCAG 2.1 AA** compliance (body text contrast >= 4.5:1).
- Respect motion preferences: fall back to simple crossfades/instant transitions if `@media (prefers-reduced-motion: reduce)` matches.

---
date: 2026-09-24
topic: config-driven-themes
---

# Config-Driven Themes — Requirements

## Summary

Make the portfolio's visual themes fully config-driven: the site owner defines each theme as a named token set (key, label, resolved mode, full CSS-variable map) in a single config theme file, which is the source of truth the theme provider renders. There is no visitor-facing theme switcher; the owner pairs light and dark themes to the OS preference and visitors receive exactly one of them.

## Problem Frame

The template ships its visual world as static CSS token blocks in `globals.css` and a duplicated key list in config. A deployer who wants the portfolio to carry their own palette must edit component-adjacent CSS, understand the token contract, and keep the bottom-of-CSS overrides in sync by hand. The three themes that currently exist (paper, carbon, blueprint) are defined twice and reachable only through a navbar toggle the owner cannot govern. Theme selection should be a config decision, not a code decision.

## Requirements

**Theming surface**

- R1. A single config theme file is the sole definition point for themes: registry order, keys, human labels, resolved color mode, and the complete set of CSS custom properties per theme.
- R2. Component code references tokens through their utility classes and CSS variables only; no component hard-codes a hex value.
- R3. Each theme's variables are rendered into a `[data-theme="<key>"]` ruleset derived from the config at render time, so editing the config alone adds or changes a theme.
- R4. `globals.css` retains only a minimal light/dark fallback used to prevent a first-paint flash before the config-derived rulesets load; the fallback declares the same tokens the config declares and is documented as derived, not authoritative.

**Selection behavior**

- R5. Config names the owner's pairing: one theme key answers the OS `prefers-color-scheme: light`, another answers `dark`; `defaultTheme` may also name a single key to force it regardless of OS.
- R6. The rendered page applies exactly one theme; visitors have no control over theme selection.
- R7. Registered themes beyond the configured pairing remain valid and selectable via config change only.

**Authoring**

- R8. Adding a theme requires only appending a token-set entry with a full variable map; no component or CSS edits are needed for it to render correctly.
- R9. Variable maps must include the complete token contract (background, foreground, muted, surface, line, line-strong, primary, secondary, accent); a partially-filled set is a config error surfaced clearly, not a silently blank surface.

## Key Decisions

- **Config is the source of truth.** Theme authors write values once, in config; the CSS fallback blocks are derived artifacts kept in sync by documentation and review, and the provider renders the authoritative rulesets.
- **No visitor-facing theme switcher.** Theme identity is a brand decision owned by the site deployer; the existing toggle component is kept dormant so re-enabling a switcher later is a config flip plus wiring, not a rebuild.
- **Token sets only.** Colors are themeable; fonts, radii, and layout metrics stay global constants. Per-theme shape variation is deferred.
- **OS light/dark pairing over single fixed theme.** Dark-mode OS users get a purpose-paired theme automatically; single-key override remains available for deployments committed to one identity.
- **Full variable maps, no derivation.** Themes declare every token explicitly rather than deriving hover/border/muted stages from a small accent palette — automatic derivation was rejected as a contrast-failure risk.

## Acceptance Examples

- **AE1 — Owner adds a theme.** **Covers R3, R8.** An owner appends a fourth token set, sets the pairing to use it for dark mode, reloads: the site renders entirely in the new ink set with no other file touched, and no first-paint flash shows the old theme.
- **AE2 — Incomplete token map.** **Covers R9.** A token set missing `--line` is registered; the build or dev console surfaces a clear error naming the missing keys instead of rendering a broken page.
- **AE3 — Single-theme override.** **Covers R5, R6.** With `defaultTheme` set to one key, all visitors on any OS see that theme; the OS preference is ignored.
- **AE4 — Pairing resolution.** **Covers R5.** With pairing configured and no override, an OS-preference-dark visitor receives the dark key's theme, a light visitor the light key's theme, on first visit and without client-side flicker.

## Scope Boundaries

### Deferred for later

- Re-enabling a visitor theme switcher (cycle button or dropdown) that reads from the same registry.
- Shape knobs: per-theme display fonts, radius scales, and layout metrics.
- Accent-hue-derived palette generation.

### Outside this feature's identity

- A CMS or server-side admin for themes — the feature is file-based; template deployers edit config, not databases.

## Dependencies / Assumptions

- Assumes the current token contract (nine named CSS variables) is stable from the Precision Grid redesign; a token rename is a breaking migration for theme authors.
- Theme rendering depends on the `data-theme` attribute strategy already in place; switching mechanics is the one allowed future change that doesn't break theme authors.

## Outstanding Questions

- **Deferred to planning:** exact resolution flow for `defaultTheme` vs pairing precedence, and whether token-map completeness is validated at build time or runtime warn-only.

---
date: 2026-09-24
status: superseded
superseded_by: docs/plans/2026-11-23-001-feat-template-and-color-mode-plan.md
type: feat
origin: docs/brainstorms/2026-09-24-config-driven-themes-requirements.md
title: feat: Config-driven theme registry and subscription
---

# feat: Config-driven theme registry and subscription

**Project:** Porto Landing (MFRozi portfolio template)
**Requirements source:** docs/brainstorms/2026-09-24-config-driven-themes-requirements.md (R1–R9, AE1–AE4)
**Plan date:** 2026-09-24

---

## 1. Summary

Move theme authorship entirely into one config theme file: a typed registry of theme ink sets (key, label, mode, full CSS-variable map) from which the theme renderer produces the authoritative `[data-theme="<key>"]` rulesets at SSR. Selection is config-owned — no visitor switcher — with OS light/dark pairing resolved by remapping next-themes' `light`/`dark` resolution onto the paired registry keys. `globals.css` demotes to a documented no-flash fallback.

## 2. Requirements (from origin)

Carried from origin with constraints honored:

- **R1** Single config theme file is the sole definition point for the registry (keys, labels, modes, full variable maps).
- **R3** Every theme's variables render into a `[data-theme="<key>"]` ruleset derived from the config at render time, so any registered theme can render.
- **R8** Adding a theme touches no other file.
- **R2** Component code keeps referencing tokens through Tailwind utilities bound to CSS variables (`--color-*` in `@theme`) — no hex values anywhere in components.
- **R4** `globals.css` retains only a minimal light/dark fallback for first-paint flash prevention, documented as derived and non-authoritative.
- **R5** Owner-facing config: `defaultTheme: "system" | <key>` plus `lightTheme`/`darkTheme` pairing keys; a single explicit key forces the theme regardless of OS.
- **R6** The page applies exactly one theme; visitors cannot switch. The ThemeToggle compound stays dormant (kept, not rendered).
- **R7** Extra registered themes (e.g. `blueprint`) stay valid; reachable only by editing config.
- **R9** A theme's variable map must contain the complete token contract; missing keys surface as a thrown error naming the missing keys during ruleset rendering (so a build fails loudly, not a blank page).

Acceptance examples AE1–AE4 (origin) are the verification matrix; each unit's scenarios map onto them.

## 3. Key Technical Decisions

- **KTD1 — Registry lives in `config/themes.ts`; `config/theme.ts` is deleted.** The target-shaped `config/themes.ts` (already drafted with the three themes) survives; `config/theme.ts` is deleted and all imports redirect. Two configs with colliding keys would otherwise split the source of truth (see origin Key Decision "Config is the source of truth").
- **KTD2 — next-themes stays as the resolution engine.** v0.4.6 supports `attribute="data-theme"`, `themes`, `value`, `enableSystem`. OS pairing is implemented by setting attribute values to registry keys while remapping resolution:
  - `themes = [lightThemeKey, darkThemeKey, ...otherKeys]`
  - `value = { light: lightThemeKey, dark: darkThemeKey }` so system preference resolves to the **paired** registry key
  - `enableSystem = defaultTheme === "system"`; when `defaultTheme` names a key, `defaultTheme` passes that key and `enableSystem: false` (pinned, AE3)
  - When `defaultTheme === "system"` with no explicit pair supplied, the pair derives as the **first theme of each mode in registry order** (R7-safe: a duplicate-mode theme like `blueprint` is shadowed, never fatal); the resolve throws only when a mode has **no** member at all
  - **The shipped config always sets the explicit pair** (`lightTheme: "light"`, `darkTheme: "dark"`) so the default registry resolves deterministically out of the box
- **KTD3 — Ruleset rendering is app-side, SSR'd.** next-themes has no variables/styles surface, so the provider also renders a `<style>` tag (SSR'd by the client-component snapshot, so no FOUC) emitting one `[data-theme="<key>"] { … }` block per registered theme from the config. Prose-is-authoritative companion: registry completeness is validated here (origin R9, "Deferred to planning": resolution).
- **KTD4 — Validation throws at render.** `themes` missing required tokens produce an Error naming each missing key. Because pages are statically rendered, this fails `next build` (AE2), satisfying "surfaced clearly, not a silently blank surface."
- **KTD5 — Testing strategy: scenario-level manual verification.** The repo has no test runner and introducing Vitest for a design-token registry was judged scope creep; each AE maps to a documented dev-server + build smoke check in U5. Unit-test infra is scrubbed for this plan; revisit if the template gains a testing story later.

## 4. High-Level Technical Design

```mermaid
flowchart TD
    A["config/themes.ts<br/>registry: ThemeDefinition[]<br/>themeConfig: pairing + defaultTheme"] -->|themes, keys| B["ThemeProvider (client)<br/>next-themes wiring"]
    A -->|"styleRuleset[t]"| C["StyleRuleset<br/>[data-theme=key] blocks"]
    B -->|attribute=value| D["html[data-theme=resolvedKey]"]
    C -->|SSR style tag| D
    D --> E["Tailwind @theme utilities<br/>(--color-* from --var tokens)"]
    E --> F["Components reference<br/>utilities only (R2)"]
```

Resolution rules (non-prescriptive sketch of the mapping, not code):

- OS dark visitor + pairing configured → `dark` resolves to `darkThemeKey` → `[data-theme=darkThemeKey]` block paints (AE4).
- `defaultTheme: "<key>"` + `enableSystem: false` → attribute pinned to `<key>` for everyone (AE3).
- `storageKey: "porto-theme"` so owner-side accidental localStorage reuse from previous template versions doesn't pin a removed theme name; next-themes does not validate stored values against the registry, so a stored key unknown to the registry survives until replaced and paints the `:root` fallback — this is why the storageKey bumps rather than relying on a "falls back to default" behavior.

## 5. Implementation Units

### U1. Consolidate the registry in `config/themes.ts`

**Goal:** One canonical registry file with the owner-facing pairing config and the token contract.
**Requirements:** R1, R5, R7, R9.
**Dependencies:** none.
**Files:**
- `config/themes.ts` (modify — the draft already holds the three ink sets; extend it)
- `config/theme.ts` (delete)
- `components/providers/ThemeProvider.tsx` (one-line import redirect `@/config/theme` → `@/config/themes` so U1 compiles standalone; U2 then replaces the file wholesale)

**Approach:**
- Extend `themeConfig` to `{ defaultTheme: "system" | ThemeKey, lightTheme?: ThemeKey, darkTheme?: ThemeKey, enableToggle: false }`; resolve the pairing when `defaultTheme === "system"`: explicit pair keys win, otherwise derive the first theme of each mode in registry order (throw only when a mode has no member). **The shipped registry sets the explicit pair** (`lightTheme: "light"`, `darkTheme: "dark"`), so the default configuration resolves deterministically despite `blueprint` sharing mode `"dark"` with `dark`.
- Export a `TOKEN_CONTRACT` const (the nine required variable names, origin R9) and a `resolvedThemeState()` helper returning `{ attributeValues: { light, dark } | undefined, defaultBaseline: ThemeKey, pinned: boolean }` — the single decision point KTD2 encodes, so U2 consumes decisions rather than re-deriving them.
- `export type ThemeKey = typeof keys[number]` union; replace `getTheme` with the same behavior typed on `ThemeKey`.
- Keep the three ink sets verbatim (light, dark, blueprint) — values already decided by the redesign.
- Pattern to follow: the typed registry shape already in `config/themes.ts`.

**Test scenarios:**
- Registry order = toggle order; keys unique (assert via the render-time validation throw per KTD4 when duplicated).
- `resolvedThemeState()` with `system` + explicit pair returns the pair's attribute map; with `system` + no pair returns mode-derived pair; with explicit `defaultTheme` key returns pinned (AE3 input).
- Missing `--line` in a theme → thrown error message lists `--line` (AE2 input).

**Verification:** `tsc` compiles and `next build` passes at this unit's boundary (the U1 redirect keeps the import graph whole until U2 rewires the provider).

### U2. Config-rendered rulesets + next-themes wiring

**Goal:** The ThemeProvider renders the authoritative `[data-theme]` rulesets from the registry and wires resolution per KTD2.
**Requirements:** R1, R3, R5, R6, R9.
**Dependencies:** U1.
**Files:**
- `components/providers/ThemeProvider.tsx` (rewrite)
- `app/layout.tsx` (prop surface stays the same; passed-through props change)

**Approach:**
- New module (or export from the provider file) `themeStyleRuleset(themes): string` — deterministic string join of `[data-theme="<key>"] { --token: value; … }` blocks; unit-pure, no DOM. **Alias blocks:** next-themes' pre-hydration head script writes the raw resolved name (`light`/`dark`) and ignores the `value` map until hydration (verified in `node_modules/next-themes/dist/index.mjs`), so the ruleset must also emit `[data-theme="light"]` and `[data-theme="dark"]` **alias blocks** duplicating the paired themes' variables whenever the pairing is non-identity — first paint then shows the correct paired ink set before hydration rewires the attribute.
- ThemeProvider renders `<style>{themeStyleRuleset(themes)}</style>` before the NextThemesProvider child, plus `attribute="data-theme"`, `themes={themeKeys}`, `value={attributeValues ?? undefined}`, `enableSystem`, `defaultTheme={baseline}`, `storageKey="porto-theme"`, `disableTransitionOnChange`.
- Registry completeness validated inside `themeStyleRuleset` (KTD4).

**Test scenarios:**
- Covers AE1/AE4/AE3 as rendered-HTML checks: dev server snapshot shows a `<style>` whose blocks cover every registry key, and the `html` attribute matches the OS preference / pinned key.
- Locating the pairing: registry with paired `light→light`, `dark→blueprint`, OS-dark browser → `data-theme="blueprint"` on `<html>`; before hydration the pre-paint script writes `data-theme="dark"` and the **alias block** paints the same ink as `blueprint`, so first paint is visually correct.
- Incomplete registry (U1 scenario) → `next build` fails with the named missing keys (AE2).
- Hydration check: no React hydration mismatch warning on reload with each of the three default themes.

**Verification:** `npm run dev` smoke + `next build`; screenshots at 1440px later in U5.

### U3. Demote `globals.css` tokens to derived fallback

**Goal:** Static CSS holds only the no-flash fallback, documented as derived.
**Requirements:** R2, R4.
**Dependencies:** U1 (names must match `TOKEN_CONTRACT`).
**Files:**
- `app/globals.css` (edit token section only; `@theme`, base, utilities unchanged)

**Approach:**
- Keep the `:root, [data-theme="light"]` and `[data-theme="dark"]` literal blocks, but with header comment: "no-flash fallback only; values are duplicated from config/themes.ts (light = graphite on paper, dark = carbon). The authoritative rulesets render from the config registry." Also fix the stale pointer so the description block references `config/themes.ts` (not the deleted `config/theme.ts`).
- `:root` keeps the light values so a no-JS first paint is never blank; with JavaScript enabled, next-themes' pre-paint script applies the resolved attribute before first paint (the alias blocks from U2 make the pre-hydration state visually identical to the resolved theme).

**Test scenarios:**
- With JavaScript enabled and OS-dark, next-themes' pre-paint script applies the resolved data-theme attribute (+ alias blocks) before first paint, so the light `:root` fallback is invisible — the resolved dark theme paints on the first frame.
- With JavaScript disabled (accepted no-JS behavior), OS-dark first paint briefly shows the light fallback values — light ink, never blank.
- One-pass search shows no `[data-theme="blueprint"]` block remains in static CSS (it's registry-rendered only).

**Verification:** `npm run build` (Tailwind compiles), visual no-flash check.

### U4. Retire the visitor switcher wiring

**Goal:** No visitor-facing theme control; ThemeToggle preserved dormant.
**Requirements:** R6, R7.
**Dependencies:** U2.
**Files:**
- `components/layout/Navbar.tsx` (remove ThemeToggle block, remove import)
- `components/compound/theme-toggle/ThemeToggle.tsx` (JSDoc parity only: mark compound as reserved/dormant, wiring-dependent on `themeConfig.enableToggle` becoming `true`)

**Approach:**
- Navbar removes the `<ThemeToggle>` block and import; right cluster keeps only the Contact action.
- ThemeToggle component untouched functionally; header comment notes the reserved state and the enable path (registry is already multi-theme, so re-enabling is config flip + wiring).

**Test scenarios:**
- Focusable-tab-order sweep: nav contains no theme button; keyboard tab order only shifts for the removed control.
- Unused icon/glyph exports: either still referenced internally (Sun/Moon glyph decode by resolved theme) or delete `Moon`/`Sun` from the icon set if orphaned after U4 — implementer decision documented in the PR body.
- Mobile (below sm) navbar right cluster renders empty after the toggle's removal — decide in implementation whether to surface the Contact CTA below sm or accept the sparse cluster; document the choice in the PR body (design-lens finding, no `safe fix` exists).

**Verification:** `npm run build` + `npm run lint` clean.

### U5. Verification sweep + authoring docs

**Goal:** Prove AE1–AE4 end-to-end and give theme authors a written recipe.
**Requirements:** R1–R9 (acceptance matrix), documentation impact from origin Decision "Config is the source of truth."
**Dependencies:** U1–U4.
**Files:**
- `README.md` (add short "Theming" section: adding a theme, pairing, one-key override, plus the derived-fallback note R4)
- `.impeccable/review/` captures (desktop.png, mobile.png at 1440 / 390)

**Approach:** Manual matrix — run each AE as a dev-server session; record the pairing key resolved in the rendered attribute; also the light/dark pair of screenshots.

**Test scenarios:**
- Covers AE1: append a synthetic fourth theme in a scratch branch without touching any other file, **select it via config** (set the pairing to its key for dark mode), rebuild green, reload — first paint shows the new ink set with no flash of the previous one.
- Covers AE4: OS-dark vs OS-light browser contexts resolve the paired keys respectively.
- Covers AE2: theme missing `--accent` fails `next build` with named key list.
- Covers AE3: `defaultTheme: "blueprint"` pins blueprint across OS settings.
- R2 audit: a one-pass search of `components/` for hex literals returns none.
- Fallback parity: static fallback values in `app/globals.css` (`:root` and `[data-theme=light/dark]` blocks) match the registry values in `config/themes.ts` (Covers origin R4).
- AA sweep per paired theme (values carried over verbatim from the Precision Grid redesign, unchanged by this plan): body text ≥ 4.5:1, plus the `--primary` focus outline ≥ 3:1 against each paired theme's background, reusing the same screenshot matrix.

**Verification:** build green, screenshots captured, README theming notes reviewed against config field names.

**Execution note:** none — conventional build order, no test-first posture required by origin.

**Patterns to follow:** `config/site.ts` typing style for owner-facing config; the plan conventions of `docs/plans/phase-6-template-overhaul-plan.md` were mirrored for section structure in this very file.

## 6. Risks & Dependencies

- **Registry value drift in the CSS fallback (R4).** The fallback duplicates registry values by hand — now including the two alias blocks the U2 ruleset adds — so if an owner tailors paired registry values but keeps stale fallback/alias values, first paint shows stale ink. Mitigation: documented-in-code fallback header, and U5 pairs the fallback with the registry values once; a generation script is deferred (follow-up candidate).
- **next-themes storageKey survival.** Visitors with an existing localStorage entry (`theme`) from earlier versions could override the owner's pairing. `storageKey` bump handles it; opening a hard-cleanup one-time flush is out of scope.
- **`value` map immutability.** next-themes computes the attribute per render from the map; passing the resolved pair on every render is a stable-object memoization detail left to implementation (severity: low).
- **Blueprint theme contrast.** The reserved third ink set has no dedicated AA audit yet — it's outside the pairing while dormant at config, so its placement only matters once flipped in the config; verify with the same contrast matrix when it gets activated.

## 7. Scope Boundaries

### Deferred to follow-up work

- A static-lite fallback generation script (or CSS-in-JS layer) that removes duplication between config and `globals.css` fallback.
- Visitor-facing switcher re-enable (cycle button or dropdown), blocked behind `themeConfig.enableToggle`.
- Shape knobs (fonts/radius/layout per theme) — outside token-sets-only scope (origin).

### Outside this feature's identity (carried verbatim)

- A CMS or server-side admin for themes — the feature is file-based; template deployers edit config, not databases.

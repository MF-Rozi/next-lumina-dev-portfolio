# Implementation Plan: Foundation and Theme Modules
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Status:** Active
**Date:** 2026-06-11

---

## 1. Summary
This plan covers the establishment of the project's visual foundation and the implementation of a robust theme management system. It leverages Tailwind CSS 4's CSS-first configuration and `next-themes` for seamless light/dark mode transitions. The theme toggle will be built using the Compound Component pattern to ensure clean separation of concerns and ease of use.

## 2. Requirements
- **R1:** Enable class-based dark mode using `next-themes`.
- **R2:** Map all design system colors to CSS variables for dynamic theme swapping.
- **R3:** Implement glassmorphic and aesthetic utility classes (`.glass-surface`, `.gem-border`, `.bg-orb`).
- **R4:** Create a `ThemeToggle` compound component with a `mounted` state to prevent hydration mismatches.
- **R5:** Ensure strict TypeScript typing and follow Next.js 16 App Router conventions.

---

## 3. Key Technical Decisions
- **KTD1: Tailwind 4 CSS-First Configuration:** Instead of `tailwind.config.ts`, we will use the `@theme` block in `app/globals.css` as per Tailwind 4's primary convention. This centralizes all design tokens in CSS variables.
- **KTD2: Compound Component Pattern:** The `ThemeToggle` will be split into `ThemeToggle` (Provider), `ThemeToggle.Button`, and `ThemeToggle.Icon` to allow flexible UI placement while sharing state.
- **KTD3: Hydration Safety:** Use a `mounted` state in the `ThemeToggle` provider to ensure the theme UI only renders once the client has hydrated, avoiding the "flicker" or hydration mismatch errors.

---

## 4. Implementation Units

### U1. Foundation: Global Design Tokens & Tailwind 4 Config
- **Goal:** Configure Tailwind 4 and define global CSS variables for the design system.
- **Files:**
  - `app/globals.css`: Define `@theme` variables and utility classes.
- **Approach:**
  - Import Tailwind 4: `@import "tailwindcss";`
  - Define `@theme` block:
    - Map colors: `--color-primary`, `--color-secondary`, `--color-surface`, etc.
    - Map fonts: `--font-body`, `--font-headline`, `--font-display`, `--font-code`.
    - Map spacing: `--spacing-section-gap`, `--spacing-container-max`.
  - Implement Utilities:
    - `.glass-surface`: `backdrop-filter`, semi-transparent background.
    - `.gem-border`: Gradient-based border using `mask-composite`.
    - `.bg-orb`: Keyframe animation for background decorative elements.
- **Verification:** Inspect the browser to ensure CSS variables are correctly mapped and Tailwind utility classes are active.

### U2. Theme Module: ThemeToggle Compound Component
- **Goal:** Build a hydration-safe theme toggle using the compound component pattern.
- **Files:**
  - `components/compound/theme-toggle/ThemeToggle.tsx`
- **Approach:**
  - Create a `ThemeToggleContext` to share state between sub-components.
  - Implement `ThemeToggle` (Root): Handles `useTheme` and `mounted` state.
  - Implement `ThemeToggle.Button`: Styled with `.glass-surface`, triggers `setTheme`.
  - Implement `ThemeToggle.Icon`: Uses `material-symbols-outlined` or custom SVGs to show the current mode.
- **Verification:** Manually toggle the theme and verify the `html` element receives the `.dark` class and the UI reflects the change without hydration errors.

---

## 5. Scope Boundaries
### Deferred for Later
- Integration of `ThemeProvider` into `app/layout.tsx` (to be done in a follow-up phase once foundation is stable).
- Actual placement of `ThemeToggle` in a header or navigation component.

### Outside This Plan
- Implementation of specific project cards or complex grid layouts.
- API route for VPS status ping.

---

## 6. Risks & Dependencies
- **Risk:** Next.js 16 hydration mismatches if `mounted` state is not handled correctly.
- **Risk:** Tailwind 4 breaking changes or syntax shifts if using very recent builds.
- **Dependency:** `next-themes` and `clsx` / `tailwind-merge` (recommended for class management).

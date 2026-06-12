# Implementation Plan: Modular UI and Final Page Assembly (Phase 5)
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Status:** Active
**Date:** 2026-06-11

---

## 1. Summary
This plan covers the final assembly of the MFR Developer Portfolio. It involves creating reusable UI and layout components, implementing the Home Page and a specific Project Detail Page (Lumina Analytics), and integrating these into the global application layout.

## 2. Requirements
- **R1:** Create a global `Navbar` with navigation links, logo, and `ThemeToggle`.
- **R2:** Create a global `Footer` with copyright text and social links.
- **R3:** Implement a reusable `ProjectCard` component with glassmorphic styling and hover effects.
- **R4:** Assemble the Home Page (`/`) with Hero, About, Tech Stack, and Projects sections.
- **R5:** Assemble the Project Detail Page (`/projects/lumina-analytics`) with visuals, action bar, and `VpsStatusTracker`.
- **R6:** Integrate `Navbar` and `Footer` into the root `layout.tsx`.

---

## 3. Key Technical Decisions
- **KTD1: Component Decoupling:** Keep layout components (`Navbar`, `Footer`) in `components/layout/` and modular UI elements in `components/ui/`.
- **KTD2: CSS Utility Extension:** Implement missing design system utilities (`.ambient-shadow`, `.hover-ambient-glow`) in `app/globals.css` to meet visual requirements.
- **KTD3: Prop-Driven UI:** Ensure `ProjectCard` is fully flexible via props to support multiple project entries.
- **KTD4: Layout Consistency:** Use the root `layout.tsx` to wrap all pages in a consistent frame (Navbar/Footer/Body) while maintaining the `ThemeProvider` context.

---

## 4. Implementation Units

### U1. Utilities: Design System Polish
- **Goal:** Add missing design system utilities to `app/globals.css`.
- **Files:**
  - `app/globals.css`: Implement `.ambient-shadow`, `.hover-ambient-glow`, and `.glass-panel`.
- **Approach:**
  - `.ambient-shadow`: Deep, soft shadow using semi-transparent primary color.
  - `.hover-ambient-glow`: `group-hover` trigger for a glowing box-shadow effect.
  - `.glass-panel`: Stronger variant of `.glass-surface` for larger containers.

### U2. Layout Components: Navbar & Footer
- **Goal:** Create persistent layout elements.
- **Files:**
  - `components/layout/Navbar.tsx`: Sticky navigation with `ThemeToggle`.
  - `components/layout/Footer.tsx`: Sticky footer with social icons and copyright.
- **Approach:**
  - Use `next/link` for internal navigation.
  - Position Navbar at the top with `backdrop-blur`.
  - Ensure Footer is pushed to the bottom using `min-h-screen flex flex-col` in layout.

### U3. Modular UI: ProjectCard
- **Goal:** Build a reusable, high-fidelity project card.
- **Files:**
  - `components/ui/ProjectCard.tsx`: Card component.
- **Approach:**
  - Props: `title: string`, `description: string`, `imageSrc: string`, `techStack: string[]`, `href: string`.
  - Apply `.glass-surface` and `.gem-border`.
  - Implement `group-hover:scale-[1.02]` and `.hover-ambient-glow`.

### U4. Home Page Assembly
- **Goal:** Implement the landing page content.
- **Files:**
  - `app/page.tsx`: Full page assembly.
- **Approach:**
  - **Hero:** Text gradient (`from-primary to-secondary`), Pulsing "Available" badge.
  - **About:** 3-column stats grid using `.glass-surface`.
  - **Tech Stack:** Grid of grayscale SVGs with hover-to-color transition using CSS filters or opacity.
  - **Projects:** Grid layout rendering multiple `<ProjectCard />`.

### U5. Project Detail Page Assembly
- **Goal:** Implement the Lumina Analytics detail view.
- **Files:**
  - `app/projects/lumina-analytics/page.tsx`: Page component.
- **Approach:**
  - Header: Title and descriptive text.
  - Visual: 16:9 container with `.ambient-shadow`.
  - Action Bar: Flex container with buttons and `<VpsStatusTracker />`.

### U6. Layout Integration
- **Goal:** Finalize the global layout structure.
- **Files:**
  - `app/layout.tsx`: Integrate Navbar and Footer.
- **Approach:**
  - Wrap `{children}` in a main container.
  - Place `<Navbar />` above and `<Footer />` below the content.

---

## 5. Scope Boundaries
### Deferred for Later
- Dynamic project routing (currently hardcoded for Lumina).
- Contact form implementation.

### Outside This Plan
- Backend VPS IP configuration (assumed existing from Phase 3).

---

## 6. Risks & Dependencies
- **Risk:** Asset paths (images/icons) must be verified in the `public/` directory.
- **Dependency:** Tailwind v4 utility support for custom classes defined in U1.
- **Dependency:** Existing `ThemeToggle` and `VpsStatusTracker` components.

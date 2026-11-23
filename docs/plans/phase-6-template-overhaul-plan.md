# Implementation Plan: Portfolio Template Overhaul (Dynamic Routing & Config)
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Status:** Completed
**Date:** 2026-06-11

---

## 1. Summary
This plan covers the architectural transition from a hardcoded portfolio to a configuration-driven template. We will centralize all content in a `config/` directory, refactor the Home Page to map over this data, and implement dynamic routing to handle an arbitrary number of project detail pages via a single reusable route.

## 2. Requirements
- **R1:** Centralize site metadata and personal info in `config/site.ts`.
- **R2:** Centralize project data (metadata + detail content) in `config/projects.ts`.
- **R3:** Refactor `app/page.tsx` to derive all Hero, Stats, Tech, and Project data from the config.
- **R4:** Replace hardcoded project routes with a dynamic route at `app/projects/[slug]/page.tsx`.
- **R5:** Implement graceful error handling (404) for invalid project slugs.
- **R6:** Maintain strict TypeScript typing for all configuration objects.

---

## 3. Key Technical Decisions
- **KTD1: Interface-First Configuration:** We will define strict TypeScript interfaces for `SiteConfig` and `Project` to ensure data integrity and provide autocompletion across the codebase.
- **KTD2: Dynamic Segment Lookup:** The project detail page will use the Next.js `[slug]` segment to fetch data from the projects array at request time (or build time via `generateStaticParams`).
- **KTD3: Decoupled Icon Mapping:** Tech stack icons will be mapped via a dedicated lookup object in the config, allowing for easy updates to the "Materials Symbols" identifiers.
- **KTD4: Content as Array:** Project "About" content will be stored as an array of strings, where each entry represents a paragraph, ensuring simple rendering without needing an HTML/Markdown parser.

---

## 4. Implementation Units

### U1. Configuration Layer Implementation
- **Goal:** Create the centralized data source and interfaces.
- **Files:**
  - `config/projects.ts`: Project data array and interface.
  - `config/site.ts`: Global site settings and personal info.
- **Approach:**
  - Define `Project` interface: `slug`, `title`, `description`, `imageSrc`, `techStack[]`, `links { github, live }`, `content[]`.
  - Define `SiteConfig` interface: `name`, `role`, `hero { titleHighlight, titleMain, bio }`, `stats[]`, `techStack[]`.
  - Populate with the existing hardcoded data from the current pages.
- **Verification:** Ensure the files export correctly and pass TypeScript validation.

### U2. Home Page Refactoring
- **Goal:** Make `app/page.tsx` entirely data-driven.
- **Files:**
  - `app/page.tsx`: Refactor sections.
  - `components/ui/ProjectCard.tsx`: Update link logic.
- **Approach:**
  - Import `siteConfig` and `projects`.
  - Map over `siteConfig.stats` for the About section.
  - Map over `siteConfig.techStack` for the Tech Stack grid.
  - Map over `projects` for the Projects Grid.
  - Update `ProjectCard` to use `/projects/${slug}` for its `href` prop.
- **Verification:** Home Page should appear identical to its current state but use config data.

### U3. Dynamic Routing Implementation
- **Goal:** Replace hardcoded project pages with a single dynamic route.
- **Files:**
  - `app/projects/[slug]/page.tsx`: New dynamic route.
  - `app/projects/lumina-analytics/page.tsx`: **DELETE**.
- **Approach:**
  - Implement `Page({ params })` (Note: `params` is a Promise in Next.js 16).
  - Use `projects.find(p => p.slug === slug)` to get project data.
  - Call `notFound()` if no project is found.
  - Map over `project.content` to render paragraphs.
  - Pass `project.links` to the Action Bar buttons.
  - (Optional) Implement `generateStaticParams()` for pre-rendering.
- **Verification:** Navigate to `/projects/lumina-analytics` and verify the content loads. Test an invalid URL to verify the 404 behavior.

---

## 5. High-Level Technical Design

```mermaid
graph TD
    A[config/projects.ts] -->|Import/Export| B[config/site.ts]
    B -->|Consume| C[app/page.tsx]
    A -->|Lookup by Slug| D[app/projects/slug/page.tsx]
    C -->|Props| E[ProjectCard]
    D -->|Props| F[VpsStatusTracker]
```

---

## 6. Risks & Dependencies
- **Risk: Next.js 16 Params:** In Next.js 16/React 19, `params` and `searchParams` are now promises. The dynamic route must `await` these.
- **Dependency:** Assets in `public/` must match the paths defined in the new config files.
- **Dependency:** `U1` must be completed before refactoring the UI components in `U2` and `U3`.

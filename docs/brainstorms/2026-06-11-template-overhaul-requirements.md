# Requirements: Portfolio Template Overhaul
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Status:** Active
**Date:** 2026-06-11

---

## 1. Summary
The goal of this overhaul is to transform the hardcoded portfolio into a clean, reusable template. All site content (personal details, tech stack, and project lists) will be centralized in a `config/` directory. This allows for rapid customization without touching UI code.

## 2. Requirements

### 2.1. Centralized Data Source
- **R1:** Create `config/projects.ts` to store an array of project objects.
- **R2:** Create `config/site.ts` as the primary entry point for site metadata, hero content, and professional stats.
- **R3:** `site.ts` must import and export the project list from `projects.ts`.

### 2.2. Config Schema
- **R4 (Personal):** Store Name, Role, Hero Bio, and Social Links.
- **R5 (Stats):** Store numerical stats (e.g., project count, streak, GPA) and their associated icons.
- **R6 (Tech Stack):** Use an explicit mapping of technology names to Material Symbol icon identifiers.
- **R7 (Projects):** Each project must define:
  - `slug`: For URL routing (e.g., `lumina-analytics`).
  - `title`, `description`, `imageSrc`.
  - `techStack`: Array of technology strings.
  - `links`: Demo and Repository URLs.
  - `content`: An array of paragraphs for the detailed project view.

### 2.3. Dynamic Routing
- **R8:** Implement a dynamic route at `app/projects/[slug]/page.tsx`.
- **R9:** This page must lookup project data from the config using the `slug` and render the Project Detail UI accordingly.
- **R10:** Handle 404/Not Found gracefully if a slug does not exist in the config.

### 2.4. Environment & Security
- **R11:** Keep `VPS_TARGET_IP` in `.env.local` for secure server-side status checks.
- **R12:** Move all public-facing demo URLs into the version-controlled `config/` files.

---

## 3. Success Criteria
- The entire Home Page content is derived from `config/site.ts`.
- Adding a new project only requires adding an entry to `config/projects.ts`.
- The hardcoded Lumina Analytics page is removed in favor of the dynamic route.

## 4. Scope Boundaries

### Deferred for Later
- Support for markdown formatting within the project "Structured Text" fields.
- Dynamic generation of OG images based on project config.

### Outside This Product's Identity
- Content Management System (CMS) integration. This template is designed for developer-centric, code-first updates.

---

## 5. Dependencies
- Next.js 16 App Router for dynamic segment handling.
- Existing `VpsStatusTracker` and `ThemeToggle` components.

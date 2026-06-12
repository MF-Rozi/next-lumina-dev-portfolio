# Software Design Document (SDD)
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Target Environment:** Vercel (Edge/Serverless Node.js)
**Tech Stack:** Next.js (App Router), React, Tailwind CSS, next-themes

---

## 1. System Overview
This project is a high-performance, statically generated (with dynamic serverless routes) developer portfolio. It implements Clean Architecture principles by strictly separating the visual presentation layer (UI components) from the domain logic (infrastructure and API calls). The application consists of two primary views:
* **Home Page:** Developer overview, tech stack display, and a modular projects grid.
* **Project Detail Page:** In-depth project view featuring dedicated Call-to-Action (CTA) elements and a real-time VPS Live Demo Status tracker.

## 2. Architectural Strategy
The application utilizes Next.js App Router (`app/` directory) to leverage React Server Components (RSC) for maximum performance and SEO, falling back to Client Components (`"use client"`) strictly for interactive UI elements.

### 2.1. Separation of Concerns
* **Presentation Layer:** React components responsible purely for rendering UI and managing local state (e.g., hover effects, toggle animations).
* **Application Layer:** Custom React Hooks that manage the orchestration between UI and data fetching.
* **Infrastructure Layer:** Next.js Route Handlers (`app/api/`) that securely execute backend tasks, such as server pinging, without exposing logic to the client.

---

## 3. Component Design (Compound Engineering)
To maintain a scalable and clean codebase, complex interactive elements will be constructed using the Compound Component pattern.

### 3.1. Theme Toggle System
Manages the global Light/Dark mode state across the application, applying the specific Green/Blue aesthetic palette.
* `ThemeToggle` (Parent Provider/Context Manager)
    * `ThemeToggle.Switch` (The sliding pill UI)
    * `ThemeToggle.IconLight` (Cyan-blue sun SVG)
    * `ThemeToggle.IconDark` (Neon-green moon SVG)

### 3.2. Project Showcase Grid
Modular components designed to enforce uniform styling and aesthetic hover states.
* `ProjectGrid` (Container handling layout and responsive behavior)
    * `ProjectCard` (Individual card accepting props for title, description, and an array of `TechStack` enums)

### 3.3. VPS Status Indicator
A domain-isolated component that visually simulates a server ping check without tightly coupling to the network logic.
* `VpsStatusTracker` (Container that subscribes to the status data)
    * `VpsStatusTracker.Indicator` (The pulsating green/red dot UI)
    * `VpsStatusTracker.Label` (Text output: "Status: Online" or "Checking Server...")

---

## 4. Data Flow & API

### 4.1. VPS Ping Mechanism
The Live Demo check is routed through a Next.js serverless function to prevent Cross-Origin Resource Sharing (CORS) issues and keep the target IP secure.

1.  **Client:** `<VpsStatusTracker>` mounts and calls `fetch('/api/vps-status')`.
2.  **API Route:** `app/api/vps-status/route.ts` receives the request.
3.  **Infrastructure:** The Node.js server executes a ping/HTTP GET request to the predefined 30-day VPS IP.
4.  **Response:** The route returns a sanitized JSON object to the client: `{ status: 'online' | 'checking' | 'offline', latency: number }`.
5.  **UI Update:** The component parses the JSON and updates the `.Indicator` and `.Label` accordingly.

---

## 5. State Management
* **Global State:** Managed by `next-themes` (persisted in `localStorage` and synchronized with the DOM via `<html>` class injection).
* **Server State:** Handled by native `fetch` caching and React's `useEffect` (or a lightweight library like SWR/React Query if polling is required for the VPS status).
* **Local State:** Managed via `useState` within isolated Client Components (e.g., mobile menu toggles).

---

## 6. Directory Structure
```text
mfr-portfolio/
├── docs/
│   └── SDD.md                      # This document
├── public/
│   └── icons/                      # SVG assets (React, Next.js, Vercel, Node.js)
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root HTML, ThemeProvider, Global Footer
│   │   ├── page.tsx                # Home Page (Hero, Skills, Projects List)
│   │   ├── project/[slug]/page.tsx # Project Detail Page (Dynamic Route)
│   │   └── api/
│   │       └── vps-status/
│   │           └── route.ts        # Infrastructure: Server Ping Logic
│   ├── components/
│   │   ├── ui/                     # Generic, reusable styled elements
│   │   ├── compound/               # Complex logic components
│   │   │   └── theme-toggle/       # Compound Theme Toggle
│   │   ├── domain/                 # Business-logic tied UI
│   │   │   └── vps-tracker/        # Status Box UI
│   │   └── layout/
│   │       └── Footer.tsx          # "Copyright © 2026 MFR. All rights reserved."
│   ├── lib/
│   │   └── utils.ts                # Helper functions (e.g., Tailwind class merging)
│   └── styles/
│       └── globals.css             # Tailwind directives and custom CSS variables
```
## 7. Security & Deployment Environment

Hosting: Vercel (Automatic CI/CD pipeline from the main GitHub branch).

Rendering Strategy: Edge network delivery for static assets (React Server Components) and Serverless Node.js execution for the API routes.

Environment Variables:

`VPS_TARGET_IP`: The IP address or URL of the 30-day VPS. This must be stored securely in Vercel's Environment Variables panel and never prefixed with `NEXT_PUBLIC_` to ensure it is hidden from the client browser.

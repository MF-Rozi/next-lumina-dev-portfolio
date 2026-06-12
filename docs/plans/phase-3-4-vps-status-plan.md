# Implementation Plan: VPS Status Module (Infrastructure & Domain UI)
**Project:** MFR Developer Portfolio & Project Showcase
**Version:** 1.0.0
**Status:** Active
**Date:** 2026-06-11

---

## 1. Summary
This plan details the implementation of the VPS Status Module, providing real-time uptime and latency tracking for a project demo server. The architecture consists of a secure server-side API route (Infrastructure) and a reactive client component (Domain UI) utilizing the project's glassmorphic design tokens.

## 2. Requirements
- **R1:** Securely fetch the target IP from the `VPS_TARGET_IP` environment variable (server-side only).
- **R2:** Implement a server-side ping/fetch mechanism with a strict 3000ms timeout.
- **R3:** Return a standardized JSON response: `{ status: 'online' | 'offline' | 'checking', latency: number }`.
- **R4:** Create a responsive UI component using the `.glass-surface` utility and pulsing status indicators.
- **R5:** Implement client-side polling (30-60s) with proper lifecycle cleanup.

---

## 3. Key Technical Decisions
- **KTD1: Server-Side Proxying:** The client will never communicate directly with the VPS IP. All requests are proxied through a Next.js API route to protect the IP and bypass CORS issues.
- **KTD2: Timeout Strategy:** Use `AbortController` in the API route to ensure the serverless function does not hang if the VPS is unresponsive.
- **KTD3: Force Dynamic Rendering:** Set `export const dynamic = 'force-dynamic'` in the API route to prevent Vercel's edge cache from serving stale status data.
- **KTD4: Polling Lifecycle:** Use a `setInterval` within a `useEffect` hook, ensuring the `clearInterval` is called on unmount to prevent memory leaks in the client browser.

---

## 4. Implementation Units

### U1. Infrastructure: VPS Status API Route
- **Goal:** Create a secure endpoint to check the demo server's availability.
- **Files:**
  - `app/api/vps-status/route.ts`: API route implementation.
- **Approach:**
  - Read `process.env.VPS_TARGET_IP`. Throw a 500 if missing.
  - Implement a `GET` handler.
  - Use `fetch` to the target IP with a 3s `AbortController` timeout.
  - Calculate latency by measuring the time before and after the request.
  - Catch errors (timeouts, connection refused) and return `{ status: 'offline', latency: 0 }`.
  - On success, return `{ status: 'online', latency: [measured_value] }`.
- **Verification:** Use a tool like `curl` or the browser to hit `/api/vps-status` and verify the JSON structure.

### U2. Domain UI: VpsStatusTracker Component
- **Goal:** Render a reactive status box with live polling.
- **Files:**
  - `components/domain/vps-tracker/VpsStatusTracker.tsx`: The tracker component.
- **Approach:**
  - Mark as `"use client"`.
  - State management: `status` ('checking' initially), `latency` (0).
  - Implementation of `fetchStatus` function.
  - `useEffect` for initial fetch and 30s interval setup.
  - UI Markup:
    - Container: `.glass-surface`, padding, rounded corners.
    - Status Indicator: A small dot with `animate-pulse`.
      - 'checking': `bg-slate-400`.
      - 'online': `bg-accent` (Emerald-500).
      - 'offline': `bg-red-500` (or define `bg-error` if preferred).
    - Label: Text mapping (e.g., "Status: Online").
    - Latency: Small text showing "XX ms".
- **Verification:** Mount the component on a page, observe the initial "checking" state, and confirm it transitions to "online" or "offline" based on the API response.

---

## 5. Scope Boundaries
### Deferred for Later
- Detailed latency history graph (beyond the current single value).
- Support for multiple VPS targets.

### Outside This Plan
- Frontend layout integration (placing the tracker on the Home/Project page).
- Server-side Cron jobs for persistent status logging.

---

## 6. Risks & Dependencies
- **Risk: Cold Starts:** Serverless function cold starts might slightly inflate the first latency measurement.
- **Risk: Environment Variables:** Implementation depends on `VPS_TARGET_IP` being set in the environment (e.g., `.env.local` or Vercel dashboard).
- **Dependency: Tailwind v4 Utilities:** Relies on `.glass-surface` and `--color-accent` established in Phase 1.

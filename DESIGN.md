---
name: Porto Landing
description: Developer portfolio and project showcase for MFRozi
colors:
  primary: "#22d3ee"
  secondary: "#38bdf8"
  accent: "#34d399"
  neutral-bg: "#09090b"
  neutral-fg: "#fafafa"
  surface: "#18181b"
typography:
  display:
    fontFamily: "Geist Sans, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Sans, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Geist Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.05em"
rounded:
  xl: "1rem"
  "2xl": "1.5rem"
spacing:
  container-max: "80rem"
  section-gap: "5rem"
components:
  card:
    backgroundColor: "rgba(24, 24, 27, 0.4)"
    rounded: "{rounded.xl}"
    padding: "24px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg}"
    rounded: "9999px"
    padding: "9px 20px"
---

# Design System: Porto Landing

## 1. Overview

**Creative North Star: "The Digital Observatory"**

Inspired by clean, glassmorphic panels and dark-space aesthetics, "The Digital Observatory" blends soft translucent surfaces with sharp, precise telemetry indicators. It mimics the interface of a scientific observatory dashboard, using custom neon glows and digital widgets (like the VPS status tracker) to frame the developer's projects.

Spacing is generous to provide breathing room and rhythm, using container boundaries to keep data structured and readable.

This system rejects side-stripe borders, generic ghost cards, unstyled monospace-abuse, overly rounded cards, and neon chaos that ruins readability.

**Key Characteristics:**
- Translucent glass layers with backdrop-blur
- Color-tuned ambient glow shadows
- Precision numeric telemetry and mono labels
- Semantic color cues (Cyan primary, Emerald accent)

## 2. Colors

The color palette is derived from deep-space darkness and crisp digital telemetry indicators.

### Primary
- **Observatory Cyan** (#22d3ee): Used for key calls-to-action, highlights, interactive active states, and focal shadows.

### Secondary
- **Stratosphere Sky** (#38bdf8): Used for supporting typography elements, secondary links, and ambient background glow highlights.

### Tertiary
- **Telemetry Emerald** (#34d399): Used for success metrics, server status, and positive interaction indicators.

### Neutral
- **Void Deep Black** (#09090b): The core background color, providing infinite contrast.
- **Nebula White** (#fafafa): High-contrast text color for primary copy.
- **Void Gray** (#18181b): Card fill color to separate layouts without hard lines.

### Named Rules
**The Rarity Rule.** Saturated primary/secondary accents are restricted to ≤ 10% of any view. The neutral-dark background defines the canvas, and color is reserved to guide the eye.

## 3. Typography

**Display Font:** Geist Sans (fallback: sans-serif)
**Body Font:** Geist Sans (fallback: sans-serif)
**Label/Mono Font:** Geist Mono (fallback: monospace)

The pairing combines the clean neo-grotesque structure of Geist Sans with the high-precision terminal voice of Geist Mono for labels and telemetry data.

### Hierarchy
- **Display** (800, clamp(2.5rem, 5vw, 4rem), 1.1): Hero titles only. Tight tracking (-0.03em).
- **Headline** (700, 1.5rem, 1.2): Section titles.
- **Title** (600, 1.125rem, 1.3): Card headings.
- **Body** (400, 1rem, 1.5): Standard copy. Line length capped at 65–75ch.
- **Label** (500, 0.875rem, tracking 0.05em): Upper-case tags and telemetry values.

### Named Rules
**The Grotesque Display Rule.** Display headings must maintain letter-spacing ≥ -0.04em (never tighter) to prevent letters from touching and feeling cramped.

## 4. Elevation

The system uses translucent panels to define boundaries and ambient color-tuned glows to project depth.

### Shadow Vocabulary
- **Ambient Low Shadow** (0 20px 50px -12px rgba(34, 211, 238, 0.2)): Deep ambient shadow beneath panels to float them off the black void.
- **Hover Glow** (0 0 30px -5px #22d3ee): Intense localized glow on hover to signal interactivity.

### Named Rules
**The Flat-At-Rest Rule.** All panels and cards rest flat against the background. Volumetric depth and glowing shadows are exclusively triggered by active hover or state changes.

## 5. Components

### Buttons
- **Shape:** Full pill (9999px radius)
- **Primary:** Background color Cyan, text color Black, 9px 20px padding.
- **Hover / Focus:** Transition bg and scale, adding a subtle cyan shadow.

### Cards / Containers
- **Corner Style:** Rounded-2xl (1.5rem / 24px radius)
- **Background:** `glass-surface` (40% Void Gray overlay with backdrop blur)
- **Border:** `gem-border` (1px border with a Cyan-Emerald gradient)
- **Internal Padding:** 24px (6rem)

### Navigation
- **Style:** Sticky top glassmorphic bar, blur backdrop. Hover state transitions links from muted white to Cyan.

### VPS Status Tracker
- **Style:** Compact glass container with status indicator dot.
- **States:** Online (pulsing Telemetry Emerald dot + latency display), Offline (solid Red dot), Checking (neutral pulsing slate dot).

## 6. Do's and Don'ts

### Do:
- **Do** check color contrast to make sure body text is ≥ 4.5:1 against the background.
- **Do** use `text-wrap: balance` on display headings to prevent awkward line breaks.
- **Do** wrap code elements and technical tags in Geist Mono with uppercase tracking.
- **Do** respect system prefers-reduced-motion settings.

### Don't:
- **Don't** use side-stripe borders (border-left or border-right) as accents on cards.
- **Don't** use gradient text combined with a gradient background (keep typography solid).
- **Don't** use border-radius larger than 16px (1rem) on cards unless specifically declared as a 2xl glass panel.
- **Don't** repeat tiny uppercase tracked kickers above every single section heading.

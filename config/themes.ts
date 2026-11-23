/**
 * Two-axis theme & template registry — single source of truth for the site's
 * design languages (`data-template`) and light/dark palettes (`data-theme`).
 *
 * Axis 1 — Template (`themeConfig.activeTemplate`):
 *   Owned by the site deployer. Selects the layout shell in `templates/<key>/`
 *   and applies its fonts, radii, structural styles, and light/dark palettes.
 *
 * Axis 2 — Color Mode (`themeConfig.defaultColorMode` + `enableModeToggle`):
 *   Managed by `next-themes` (`light` | `dark` | `system`). Visitors can switch
 *   between light and dark when `enableModeToggle` is `true`.
 *
 * To add a 4th+ template:
 *   1. Add a new entry to `templates` below with all required color, font, and radius tokens.
 *   2. Create `templates/<key>/` exporting a `TemplateModule` and register it in `templates/registry.ts`.
 */

export const COLOR_TOKEN_CONTRACT = [
  "--background",
  "--foreground",
  "--muted",
  "--surface",
  "--line",
  "--line-strong",
  "--primary",
  "--on-primary",
  "--secondary",
  "--accent",
  "--danger",
] as const;

export const FONT_TOKEN_CONTRACT = [
  "--tpl-font-body",
  "--tpl-font-headline",
  "--tpl-font-display",
  "--tpl-font-code",
] as const;

export const RADIUS_TOKEN_CONTRACT = [
  "--tpl-radius-card",
  "--tpl-radius-button",
  "--tpl-radius-badge",
] as const;

export type ColorToken = (typeof COLOR_TOKEN_CONTRACT)[number];
export type FontToken = (typeof FONT_TOKEN_CONTRACT)[number];
export type RadiusToken = (typeof RADIUS_TOKEN_CONTRACT)[number];
export type ColorMode = "light" | "dark";

export interface TemplateDefinition {
  /** Registry key — written to <html data-template="key"> */
  key: string;
  /** Human-readable template name */
  label: string;
  /** Short design-language summary */
  description: string;
  /** Font variable bindings mapped to Tailwind `@theme inline` `--font-*` */
  fonts: Record<FontToken, string>;
  /** Corner radii mapped to Tailwind `@theme inline` `--radius-*` */
  radii: Record<RadiusToken, string>;
  /** Complete WCAG-checked color palettes for both light and dark modes */
  modes: Record<ColorMode, Record<ColorToken, string>>;
}

export const templates = {
  "precision-grid": {
    key: "precision-grid",
    label: "Precision Grid",
    description: "Editorial hairline grid with IBM Plex typography and crisp corners.",
    fonts: {
      "--tpl-font-body": "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-headline": "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-display": "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-code": "var(--font-plex-mono), ui-monospace, monospace",
    },
    radii: {
      "--tpl-radius-card": "8px",
      "--tpl-radius-button": "6px",
      "--tpl-radius-badge": "4px",
    },
    modes: {
      light: {
        "--background": "#ffffff",
        "--foreground": "#16191d",
        "--muted": "#5a646e",
        "--surface": "#f6f7f8",
        "--line": "#e3e6e9",
        "--line-strong": "#16191d",
        "--primary": "#0f62fe",
        "--on-primary": "#ffffff",
        "--secondary": "#135fd8",
        "--accent": "#198038",
        "--danger": "#da1e28",
      },
      dark: {
        "--background": "#0e1012",
        "--foreground": "#e8eaec",
        "--muted": "#979faa",
        "--surface": "#171a1d",
        "--line": "#25282c",
        "--line-strong": "#e8eaec",
        "--primary": "#4589ff",
        "--on-primary": "#0e1012",
        "--secondary": "#78a9ff",
        "--accent": "#42be65",
        "--danger": "#fa4d56",
      },
    },
  },
  "digital-observatory": {
    key: "digital-observatory",
    label: "Digital Observatory",
    description: "Translucent panels, pill controls, crisp hover borders, and Geist typography.",
    fonts: {
      "--tpl-font-body": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-headline": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-display": "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-code": "var(--font-geist-mono), ui-monospace, monospace",
    },
    radii: {
      "--tpl-radius-card": "16px",
      "--tpl-radius-button": "9999px",
      "--tpl-radius-badge": "9999px",
    },
    modes: {
      light: {
        "--background": "#ffffff",
        "--foreground": "#09090b",
        "--muted": "#52525b",
        "--surface": "#f4f4f5",
        "--line": "#e4e4e7",
        "--line-strong": "#09090b",
        "--primary": "#0e7490",
        "--on-primary": "#ffffff",
        "--secondary": "#155e75",
        "--accent": "#047857",
        "--danger": "#dc2626",
      },
      dark: {
        "--background": "#09090b",
        "--foreground": "#fafafa",
        "--muted": "#a1a1aa",
        "--surface": "#18181b",
        "--line": "#27272a",
        "--line-strong": "#fafafa",
        "--primary": "#22d3ee",
        "--on-primary": "#09090b",
        "--secondary": "#38bdf8",
        "--accent": "#34d399",
        "--danger": "#f87171",
      },
    },
  },
  blueprint: {
    key: "blueprint",
    label: "Blueprint",
    description: "Technical drafting sheet with orthogonal grid, sharp corners, and Space Grotesk.",
    fonts: {
      "--tpl-font-body": "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-headline": "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-display": "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
      "--tpl-font-code": "var(--font-plex-mono), ui-monospace, monospace",
    },
    radii: {
      "--tpl-radius-card": "2px",
      "--tpl-radius-button": "2px",
      "--tpl-radius-badge": "2px",
    },
    modes: {
      light: {
        "--background": "#f2f7fc",
        "--foreground": "#0f2942",
        "--muted": "#3b5b7a",
        "--surface": "#e6eff8",
        "--line": "#c3d6ea",
        "--line-strong": "#0f2942",
        "--primary": "#0b4f8c",
        "--on-primary": "#ffffff",
        "--secondary": "#093f70",
        "--accent": "#117a37",
        "--danger": "#c51f29",
      },
      dark: {
        "--background": "#0d2137",
        "--foreground": "#dce9f7",
        "--muted": "#8fabcb",
        "--surface": "#122a45",
        "--line": "#25415f",
        "--line-strong": "#dce9f7",
        "--primary": "#79b8ff",
        "--on-primary": "#0d2137",
        "--secondary": "#a3c9f2",
        "--accent": "#42be65",
        "--danger": "#ff757f",
      },
    },
  },
} as const satisfies Record<string, TemplateDefinition>;

export type TemplateKey = keyof typeof templates;

export interface ThemeConfig {
  /** Active site template (owner-configured; determines design language & layout). */
  activeTemplate: TemplateKey;
  /** Default color mode: 'system' follows OS preference, or pin 'light' / 'dark'. */
  defaultColorMode: "system" | ColorMode;
  /** Shows the Light/Dark toggle in the navbar when true. */
  enableModeToggle: boolean;
}

/** Owner-facing theme & template configuration. */
export const themeConfig: ThemeConfig = {
  activeTemplate: "precision-grid",
  defaultColorMode: "system",
  enableModeToggle: true,
};

export const templateKeys = Object.keys(templates) as TemplateKey[];

export function getActiveTemplate(): TemplateDefinition {
  const active = templates[themeConfig.activeTemplate];
  if (!active) {
    throw new Error(
      `Theme config error: activeTemplate "${String(themeConfig.activeTemplate)}" does not exist in config/themes.ts.`
    );
  }
  return active;
}

function parseHexColor(hex: string): [number, number, number] | null {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex.trim());
  if (!match) return null;
  const int = parseInt(match[1], 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(rgb[0]) + 0.7152 * toLinear(rgb[1]) + 0.0722 * toLinear(rgb[2]);
}

function contrastRatio(hexA: string, hexB: string): number | null {
  const rgbA = parseHexColor(hexA);
  const rgbB = parseHexColor(hexB);
  if (!rgbA || !rgbB) return null;
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Validates that every registered template declares all required color, font,
 * and radius tokens, and satisfies WCAG 2.1 AA contrast ratios in both modes.
 */
export function validateTemplates(
  registry: Record<string, TemplateDefinition> = templates
): void {
  for (const [entryKey, template] of Object.entries(registry)) {
    if (template.key !== entryKey) {
      throw new Error(
        `Template registry error: entry "${entryKey}" has mismatched key "${template.key}".`
      );
    }

    const fontVars = template.fonts as Record<string, string | undefined>;
    const missingFonts = FONT_TOKEN_CONTRACT.filter(
      (token) => typeof fontVars[token] !== "string" || fontVars[token].trim().length === 0
    );
    if (missingFonts.length > 0) {
      throw new Error(
        `Template "${template.key}" is missing required font tokens: ${missingFonts.join(", ")}`
      );
    }

    const radiusVars = template.radii as Record<string, string | undefined>;
    const missingRadii = RADIUS_TOKEN_CONTRACT.filter(
      (token) => typeof radiusVars[token] !== "string" || radiusVars[token].trim().length === 0
    );
    if (missingRadii.length > 0) {
      throw new Error(
        `Template "${template.key}" is missing required radius tokens: ${missingRadii.join(", ")}`
      );
    }

    for (const mode of ["light", "dark"] as const) {
      const palette = template.modes[mode] as Record<string, string | undefined> | undefined;
      if (!palette) {
        throw new Error(
          `Template "${template.key}" is missing required "${mode}" color mode.`
        );
      }

      const missingColors = COLOR_TOKEN_CONTRACT.filter(
        (token) => typeof palette[token] !== "string" || palette[token].trim().length === 0
      );
      if (missingColors.length > 0) {
        throw new Error(
          `Template "${template.key}" (${mode}) is missing required color tokens: ${missingColors.join(", ")}`
        );
      }

      const checks: Array<{ pair: [ColorToken, ColorToken]; min: number; label: string }> = [
        { pair: ["--foreground", "--background"], min: 4.5, label: "foreground/background" },
        { pair: ["--muted", "--background"], min: 4.5, label: "muted/background" },
        { pair: ["--on-primary", "--primary"], min: 4.5, label: "on-primary/primary" },
        { pair: ["--primary", "--background"], min: 3.0, label: "primary/background" },
        { pair: ["--accent", "--background"], min: 3.0, label: "accent/background" },
        { pair: ["--danger", "--background"], min: 3.0, label: "danger/background" },
      ];

      for (const { pair, min, label } of checks) {
        const ratio = contrastRatio(palette[pair[0]]!, palette[pair[1]]!);
        if (ratio !== null && ratio < min) {
          throw new Error(
            `WCAG AA contrast failure in template "${template.key}" (${mode}): ${label} (${palette[pair[0]]} on ${palette[pair[1]]}) is ${ratio.toFixed(2)}:1 (minimum ${min}:1).`
          );
        }
      }
    }
  }
}

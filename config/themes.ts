/**
 * Global theme registry — single source of truth for the site's themes.
 *
 * Each entry is one "ink set": a key (applied as `data-theme` on <html>),
 * a label for UI, the resolved mode ('light' | 'dark', used for system
 * preference matching and glyph selection), and the full CSS-variable map
 * rendered into `[data-theme="<key>"]` blocks at runtime.
 *
 * To add a theme (e.g. the reserved `blueprint` drafting world):
 *   1. append a ThemeDefinition with a full variable set
 *   2. the navbar toggle and ThemeProvider pick it up automatically
 */

export interface ThemeDefinition {
  /** Registry key — written to <html data-theme="key"> */
  key: string;
  /** Human label shown in the toggle tooltip */
  label: string;
  /** Resolved color mode. 'light'/'dark' keys also answer the OS preference. */
  mode: "light" | "dark";
  /** CSS custom properties applied under `[data-theme="<key>"]` */
  variables: Record<string, string>;
}

/** Assorted ink sets. Order defines the toggle's cycle order. */
export const themes: ThemeDefinition[] = [
  {
    key: "light",
    label: "Graphite on paper",
    mode: "light",
    variables: {
      "--background": "#ffffff",
      "--foreground": "#16191d",
      "--muted": "#5a646e",
      "--surface": "#f6f7f8",
      "--line": "#e3e6e9",
      "--line-strong": "#16191d",
      "--primary": "#0f62fe",
      "--secondary": "#135fd8",
      "--accent": "#198038",
    },
  },
  {
    key: "dark",
    label: "Carbon",
    mode: "dark",
    variables: {
      "--background": "#0e1012",
      "--foreground": "#e8eaec",
      "--muted": "#979faa",
      "--surface": "#171a1d",
      "--line": "#25282c",
      "--line-strong": "#e8eaec",
      "--primary": "#4589ff",
      "--secondary": "#78a9ff",
      "--accent": "#42be65",
    },
  },
  {
    key: "blueprint",
    label: "Blueprint",
    mode: "dark",
    variables: {
      "--background": "#0d2137",
      "--foreground": "#dce9f7",
      "--muted": "#8fabcb",
      "--surface": "#122a45",
      "--line": "#25415f",
      "--line-strong": "#dce9f7",
      "--primary": "#79b8ff",
      "--secondary": "#a3c9f2",
      "--accent": "#42be65",
    },
  },
];

/** Theme configuration. */
export const themeConfig = {
  /** 'system' resolves to the first theme whose mode answers the OS preference. */
  defaultTheme: "system",
  /** Hides the theme switcher entirely when false. */
  enableToggle: true,
} as const;

/** Keys next-themes should cycle through. */
export const themeKeys = themes.map((t) => t.key);

export function getTheme(key: string): ThemeDefinition | undefined {
  return themes.find((t) => t.key === key);
}

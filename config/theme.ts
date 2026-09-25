/**
 * Global site theming configuration.
 *
 * The template ships multiple token sets defined in `app/globals.css`
 * (`:root`/`[data-theme="..."]` blocks). Register each set's key here
 * and the toggle resolves inside `themes`.
 */
export const themeConfig = {
  /** 'system' offers light/dark per OS preference; any key below forces it. */
  defaultTheme: "system",
  /** Registered theme keys — reserved for future sets such as `blueprint`. */
  themes: ["light", "dark"] as const,
  /** Hides the theme switcher entirely when false. */
  enableToggle: true,
} as const;

export type ThemeName = Exclude<(typeof themeConfig)["themes"][number], never>;

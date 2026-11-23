"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export interface AppThemeProviderProps {
  children: React.ReactNode;
  defaultColorMode: "system" | "light" | "dark";
  enableModeToggle: boolean;
}

/**
 * Thin client wrapper around `next-themes` managing only the Light/Dark
 * color-mode axis (`data-theme="light" | "dark"`).
 *
 * `storageKey="porto-color-mode"` is intentionally distinct from the legacy
 * `"porto-theme"` key so stale stored values like `"blueprint"` cannot poison
 * the `data-theme` attribute.
 */
export function ThemeProvider({
  children,
  defaultColorMode,
  enableModeToggle,
}: AppThemeProviderProps) {
  const forcedTheme =
    !enableModeToggle && defaultColorMode !== "system"
      ? defaultColorMode
      : undefined;

  return (
    <NextThemesProvider
      attribute="data-theme"
      themes={["light", "dark"]}
      defaultTheme={defaultColorMode}
      enableSystem={defaultColorMode === "system" || enableModeToggle}
      forcedTheme={forcedTheme}
      storageKey="porto-color-mode"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

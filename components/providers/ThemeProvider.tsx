"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { themeConfig } from "@/config/theme";

export function ThemeProvider({
  children,
  defaultTheme = themeConfig.defaultTheme,
  themes = [...themeConfig.themes],
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      themes={themes}
      defaultTheme={defaultTheme}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

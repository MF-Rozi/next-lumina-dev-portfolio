"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility for merging tailwind classes
 */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ThemeContextType = {
  theme: string | undefined;
  resolvedTheme: string | undefined;
  setTheme: (theme: string) => void;
  mounted: boolean;
};

const ThemeToggleContext = React.createContext<ThemeContextType | undefined>(
  undefined
);

function useThemeToggleContext() {
  const context = React.useContext(ThemeToggleContext);
  if (!context) {
    throw new Error(
      "ThemeToggle sub-components must be rendered within a <ThemeToggle />"
    );
  }
  return context;
}

/**
 * Root Provider for the ThemeToggle compound component.
 * Handles next-themes integration and hydration safety.
 */
export function ThemeToggle({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);
  const { theme, resolvedTheme, setTheme } = useTheme();

  // Prevent hydration mismatch
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const value = React.useMemo(
    () => ({ theme, resolvedTheme, setTheme, mounted }),
    [theme, resolvedTheme, setTheme, mounted]
  );

  return (
    <ThemeToggleContext.Provider value={value}>
      {children}
    </ThemeToggleContext.Provider>
  );
}

/**
 * Interactive button for the ThemeToggle.
 */
ThemeToggle.Button = function ThemeToggleButton({
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { resolvedTheme, setTheme, mounted } = useThemeToggleContext();

  const toggleTheme = () => {
    if (!mounted) return;
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "glass-surface flex h-10 w-10 items-center justify-center rounded-full transition-all hover:scale-105 active:scale-95",
        className
      )}
      aria-label="Toggle theme"
      {...props}
    />
  );
};

/**
 * Dynamic icon that reflects the current theme state.
 * Uses Material Symbols Outlined text as requested.
 */
ThemeToggle.Icon = function ThemeToggleIcon({
  className,
}: {
  className?: string;
}) {
  const { resolvedTheme, mounted } = useThemeToggleContext();

  // During SSR or before mounting, we render a placeholder to avoid layout shift
  if (!mounted) {
    return (
      <span
        className={cn("material-symbols-outlined opacity-0", className)}
        aria-hidden="true"
      >
        light_mode
      </span>
    );
  }

  return (
    <span className={cn("material-symbols-outlined", className)}>
      {resolvedTheme === "dark" ? "light_mode" : "dark_mode"}
    </span>
  );
};

export default ThemeToggle;

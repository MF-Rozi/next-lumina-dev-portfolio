"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Moon, Sun } from "@/components/ui/icons";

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
 * Before hydration it renders the inactive glyph so the box never shifts.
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
        "flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted transition-colors hover:border-muted hover:text-foreground",
        className
      )}
      aria-label="Toggle theme"
      {...props}
    />
  );
};

/**
 * Glyph that reflects the current theme state.
 */
ThemeToggle.Icon = function ThemeToggleIcon({
  className,
}: {
  className?: string;
}) {
  const { resolvedTheme, mounted } = useThemeToggleContext();

  if (!mounted) {
    return (
      <span className={cn("opacity-0", className)} aria-hidden="true">
        <Sun size={15} />
      </span>
    );
  }

  return (
    <span className={className} aria-hidden="true">
      {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
    </span>
  );
};

export default ThemeToggle;

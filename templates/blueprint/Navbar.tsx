"use client";

import * as React from "react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ThemeToggle } from "@/components/compound/theme-toggle/ThemeToggle";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import { useActiveSection } from "@/components/layout/useActiveSection";
import { siteConfig } from "@/config/site";
import type { TemplateNavbarProps } from "@/templates/types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Blueprint header.
 * Hosts the single per-page `VpsStatusTracker` widget (HomeView and ProjectView
 * omit their own instances to prevent duplicate polling).
 */
export function BlueprintNavbar({ enableModeToggle }: TemplateNavbarProps) {
  const activeSection = useActiveSection();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-line bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-badge border border-line-strong bg-primary font-code text-xs font-semibold text-on-primary">
              {siteConfig.logo.initial}
            </span>
            <span className="font-code text-xs font-medium text-foreground">
              {siteConfig.logo.text}
            </span>
          </Link>

          <span className="hidden lg:inline-block h-4 w-px bg-line" aria-hidden="true" />

          <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {siteConfig.navLinks.map((link) => {
              const sectionId = link.href.replace("/#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-code text-xs transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <VpsStatusTracker compact className="hidden sm:flex" />

          {enableModeToggle && (
            <ThemeToggle>
              <ThemeToggle.Button>
                <ThemeToggle.Icon />
              </ThemeToggle.Button>
            </ThemeToggle>
          )}

          <Link
            href="/#contact"
            className="flex h-9 items-center justify-center rounded-button bg-primary px-4 font-code text-xs font-semibold text-on-primary transition-colors hover:bg-secondary"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

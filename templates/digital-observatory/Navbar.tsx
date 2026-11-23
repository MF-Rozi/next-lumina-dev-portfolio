"use client";

import * as React from "react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ThemeToggle } from "@/components/compound/theme-toggle/ThemeToggle";
import { useActiveSection } from "@/components/layout/useActiveSection";
import { siteConfig } from "@/config/site";
import type { TemplateNavbarProps } from "@/templates/types";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function ObservatoryNavbar({ enableModeToggle }: TemplateNavbarProps) {
  const activeSection = useActiveSection();

  return (
    <nav className="sticky top-0 z-50 w-full glass-surface border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-badge bg-primary font-code text-xs font-bold text-on-primary transition-transform group-hover:scale-105">
            {siteConfig.logo.initial}
          </span>
          <span className="text-lg font-bold tracking-[-0.02em] text-foreground">
            {siteConfig.logo.text}
            <span className="text-primary">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {siteConfig.navLinks.map((link) => {
            const sectionId = link.href.replace("/#", "");
            const isActive = activeSection === sectionId;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors",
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

        <div className="flex items-center gap-3">
          {enableModeToggle && (
            <ThemeToggle>
              <ThemeToggle.Button>
                <ThemeToggle.Icon />
              </ThemeToggle.Button>
            </ThemeToggle>
          )}

          <Link
            href="/#contact"
            className="flex h-9 items-center justify-center rounded-button bg-primary px-5 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

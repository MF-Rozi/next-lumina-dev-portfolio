"use client";

import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function ObservatoryFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-line bg-surface/30 px-6 py-12">
      <div className="mx-auto flex max-w-container-max flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-foreground">
            {siteConfig.logo.text}
            <span className="text-primary">.</span>{" "}
            <span className="font-normal text-muted">© {currentYear}</span>
          </span>
          <p className="data-label">Built with Next.js & Tailwind CSS</p>
        </div>

        <div className="flex items-center gap-6">
          {siteConfig.socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

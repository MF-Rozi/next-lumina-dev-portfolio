"use client";

import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function BlueprintFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-line bg-background px-6 py-10">
      <div className="mx-auto flex max-w-container-max flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-code text-xs text-muted">
          <span>
            © {currentYear} {siteConfig.logo.text}
          </span>
          <span aria-hidden="true">·</span>
          <span>Built with Next.js & Tailwind CSS</span>
        </div>

        <div className="flex items-center gap-6">
          {siteConfig.socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-code text-xs text-muted underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

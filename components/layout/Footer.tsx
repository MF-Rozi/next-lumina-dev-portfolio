"use client";

import * as React from "react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-foreground/5 bg-background py-12 px-6">
      <div className="mx-auto max-w-container-max flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-sm font-medium text-foreground">
            Copyright © {currentYear} MFR. All rights reserved.
          </span>
          <p className="text-xs text-foreground/50">
            Built with Next.js 16 and Tailwind CSS 4.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="https://github.com" className="text-foreground/50 hover:text-primary transition-colors">
            GitHub
          </Link>
          <Link href="https://linkedin.com" className="text-foreground/50 hover:text-primary transition-colors">
            LinkedIn
          </Link>
          <Link href="https://twitter.com" className="text-foreground/50 hover:text-primary transition-colors">
            Twitter
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

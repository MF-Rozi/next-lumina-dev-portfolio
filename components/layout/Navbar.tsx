"use client";

import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/compound/theme-toggle/ThemeToggle";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full glass-surface">
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold group-hover:rotate-12 transition-transform">
            M
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            MFR<span className="text-primary">.</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <Link href="/#projects" className="hover:text-primary transition-colors">
            Projects
          </Link>
          <Link href="/#about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/#stack" className="hover:text-primary transition-colors">
            Stack
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle>
            <ThemeToggle.Button>
              <ThemeToggle.Icon />
            </ThemeToggle.Button>
          </ThemeToggle>
          
          <Link 
            href="/#contact" 
            className="hidden sm:flex h-9 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

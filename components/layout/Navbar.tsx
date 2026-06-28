"use client";

import * as React from "react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ThemeToggle } from "@/components/compound/theme-toggle/ThemeToggle";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import { siteConfig } from "@/config/site";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Navbar() {
  const [activeSection, setActiveSection] = React.useState<string>("");

  React.useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full glass-surface">
      <div className="mx-auto flex h-16 max-w-container-max items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold group-hover:rotate-12 transition-transform">
            {siteConfig.logo.initial}
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            {siteConfig.logo.text}<span className="text-primary">.</span>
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
                  isActive ? "text-primary font-semibold" : "text-foreground/70 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {/* Flexible container for links/telemetry */}
          <div className="flex items-center gap-3">
            <VpsStatusTracker />
          </div>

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

import { projects, type Project } from "./projects";

export interface SiteConfig {
  name: string;
  role: string;
  email: string;
  aboutMe: string;
  logo: {
    initial: string;
    text: string;
  };
  navLinks: {
    label: string;
    href: string;
  }[];
  socialLinks: {
    label: string;
    href: string;
  }[];
  hero: {
    titleHighlight: string;
    titleMain: string;
    bio: string;
  };
  stats: {
    label: string;
    value: string;
    icon: string;
  }[];
  techStack: {
    name: string;
    icon: string;
  }[];
  /** Maximum number of featured projects shown on the Home page before overflowing to /projects. */
  featuredProjectsLimit: number;
  projects: Project[];
}

export const siteConfig: SiteConfig = {
  name: "MFRozi",
  role: "Full-Stack Developer",
  email: "contact@mfr.dev",
  aboutMe:
    "I work across the frontend and backend with a focus on clear architecture, predictable data flows, and accessible interfaces. Most of my day-to-day work involves TypeScript, React, Next.js, and PostgreSQL—shipping web applications and internal tooling that stay easy to read and operate after launch.",
  logo: {
    initial: "R",
    text: "MFRozi",
  },
  navLinks: [
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Stack", href: "/#stack" },
  ],
  socialLinks: [
    { label: "GitHub", href: "https://github.com/mf-rozi" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mfrozi" },
    { label: "Threads", href: "https://threads.com/mfrozi" },
  ],
  hero: {
    titleHighlight: "Full-stack developer",
    titleMain: "building web apps and developer tools.",
    bio: "I build maintainable TypeScript web applications, APIs, and internal tooling with Next.js, Node.js, and PostgreSQL.",
  },
  stats: [
    { label: "Location", value: "Remote · UTC+7", icon: "location_on" },
    { label: "Focus", value: "Web & Tooling", icon: "code" },
    { label: "Primary Stack", value: "Next.js · TS", icon: "layers" },
  ],
  techStack: [
    { name: "React", icon: "deployed_code" },
    { name: "Next.js", icon: "layers" },
    { name: "TypeScript", icon: "code_blocks" },
    { name: "Tailwind", icon: "palette" },
    { name: "Node.js", icon: "hub" },
    { name: "PostgreSQL", icon: "database" },
    { name: "Vercel", icon: "cloud" },
    { name: "Docker", icon: "box" },
    { name: "Figma", icon: "design_services" },
    { name: "Git", icon: "commit" },
    { name: "Redis", icon: "memory" },
    { name: "Python", icon: "terminal" },
  ],
  featuredProjectsLimit: 4,
  projects,
};

/**
 * Returns up to `featuredProjectsLimit` projects for the Home page,
 * prioritizing items with `featured: true` while preserving catalog order.
 */
export function getFeaturedProjects(
  allProjects: Project[] = siteConfig.projects,
  limit: number = siteConfig.featuredProjectsLimit
): Project[] {
  const featured = allProjects.filter((project) => project.featured);
  const rest = allProjects.filter((project) => !project.featured);
  return [...featured, ...rest].slice(0, limit);
}

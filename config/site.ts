import { projects } from "./projects";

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
  projects: typeof projects;
}

export const siteConfig: SiteConfig = {
  name: "MFRozi",
  role: "Full-Stack Developer",
  email: "contact@mfr.dev",
  aboutMe: "I am a passionate Full-Stack Developer dedicated to crafting high-performance, scalable web applications. My approach combines technical precision with a strong focus on user experience, ensuring every line of code serves a meaningful purpose in the digital landscape.",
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
    titleHighlight: "Crafting Digital Experiences",
    titleMain: "with Precision & Purpose",
    bio: "Full-stack developer specializing in building high-performance, visually stunning applications with Next.js and Tailwind CSS.",
  },
  stats: [
    { label: "Projects Completed", value: "12+", icon: "analytics" },
    { label: "GitHub Streak", value: "45 Days", icon: "bolt" },
    { label: "Academic Excellence", value: "3.9/4.0 GPA", icon: "school" },
  ],
  techStack: [
    { name: "React", icon: "terminal" },
    { name: "Next.js", icon: "terminal" },
    { name: "TypeScript", icon: "terminal" },
    { name: "Tailwind", icon: "terminal" },
    { name: "Node.js", icon: "terminal" },
    { name: "PostgreSQL", icon: "terminal" },
    { name: "Vercel", icon: "terminal" },
    { name: "Docker", icon: "terminal" },
    { name: "Figma", icon: "terminal" },
    { name: "Git", icon: "terminal" },
    { name: "Redis", icon: "terminal" },
    { name: "Python", icon: "terminal" },
  ],
  projects: projects,
};

import type { ComponentType } from "react";
import type { Project } from "@/config/projects";
import type { SiteConfig } from "@/config/site";

export interface TemplateNavbarProps {
  enableModeToggle: boolean;
}

export interface HomeViewProps {
  site: SiteConfig;
  featuredProjects: Project[];
  totalProjectsCount: number;
}

export interface ProjectsViewProps {
  site: SiteConfig;
  projects: Project[];
}

export interface ProjectViewProps {
  site: SiteConfig;
  project: Project;
}

/**
 * Contract for every registered site template under `templates/<key>/`.
 *
 * Layout invariants:
 * - `HomeView` MUST preserve `section[id]` for `"about"`, `"stack"`, `"projects"`,
 *   and `"contact"` so `useActiveSection()` and `siteConfig.navLinks` stay intact.
 * - Render at most ONE `VpsStatusTracker` per rendered page to avoid duplicate
 *   30-second `/api/vps-status` polling loops (e.g. if `Navbar` renders it,
 *   `HomeView` and `ProjectView` omit it).
 * - Never render legacy Material Symbols names from `site.stats[].icon` or
 *   `site.techStack[].icon` as raw text.
 */
export interface TemplateModule {
  Navbar: ComponentType<TemplateNavbarProps>;
  Footer: ComponentType;
  HomeView: ComponentType<HomeViewProps>;
  ProjectsView: ComponentType<ProjectsViewProps>;
  ProjectView: ComponentType<ProjectViewProps>;
}

import * as React from "react";
import { getFeaturedProjects, siteConfig } from "@/config/site";
import { themeConfig } from "@/config/themes";
import { getTemplateModule } from "@/templates/registry";

export default function Home() {
  const { HomeView } = getTemplateModule(themeConfig.activeTemplate);
  const featuredProjects = getFeaturedProjects();

  return (
    <HomeView
      site={siteConfig}
      featuredProjects={featuredProjects}
      totalProjectsCount={siteConfig.projects.length}
    />
  );
}

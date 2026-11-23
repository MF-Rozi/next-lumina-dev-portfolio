import * as React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { themeConfig } from "@/config/themes";
import { getTemplateModule } from "@/templates/registry";

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: `Complete project archive by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  const { ProjectsView } = getTemplateModule(themeConfig.activeTemplate);

  return <ProjectsView site={siteConfig} projects={siteConfig.projects} />;
}

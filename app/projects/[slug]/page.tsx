import * as React from "react";
import { notFound } from "next/navigation";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { themeConfig } from "@/config/themes";
import { getTemplateModule } from "@/templates/registry";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const { ProjectView } = getTemplateModule(themeConfig.activeTemplate);

  return <ProjectView site={siteConfig} project={project} />;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

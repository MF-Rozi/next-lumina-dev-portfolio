import * as React from "react";
import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowLeft } from "@/components/ui/icons";
import type { ProjectsViewProps } from "@/templates/types";

export function BlueprintProjectsView({ projects }: ProjectsViewProps) {
  return (
    <div className="blueprint-grid flex flex-col w-full min-h-screen">
      <section className="px-6 pt-16 pb-10">
        <div className="mx-auto max-w-container-max rounded-card border border-line bg-background/95 p-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 font-code text-xs text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft size={15} />
            Back to home
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h1 className="mb-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] md:text-5xl">
                Projects
              </h1>
              <p className="text-lg leading-relaxed text-muted">
                Selected web applications, developer tools, and infrastructure
                projects.
              </p>
            </div>
            <span className="data-label">{projects.length} projects</span>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 pt-4">
        <div className="mx-auto max-w-container-max">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                description={project.description}
                imageSrc={project.imageSrc}
                techStack={project.techStack}
                href={`/projects/${project.slug}`}
                className="bg-background/95"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

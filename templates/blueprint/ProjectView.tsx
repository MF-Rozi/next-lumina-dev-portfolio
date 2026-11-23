import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Code, Monitor } from "@/components/ui/icons";
import type { ProjectViewProps } from "@/templates/types";

/**
 * Blueprint project detail page.
 * Intentionally omits a second `VpsStatusTracker` because `BlueprintNavbar`
 * already renders the single per-page tracker instance.
 */
export function BlueprintProjectView({ project }: ProjectViewProps) {
  return (
    <div className="blueprint-grid flex flex-col w-full min-h-screen">
      {/* Header */}
      <section className="px-6 pt-16 pb-10">
        <div className="mx-auto max-w-container-max rounded-card border border-line bg-background/95 p-8">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 font-code text-xs text-muted transition-colors hover:text-primary"
          >
            <ArrowLeft size={15} />
            Back to projects
          </Link>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="mb-5 text-4xl font-bold leading-[1.1] tracking-[-0.03em] md:text-5xl">
                {project.title}
              </h1>
              <p className="text-lg leading-relaxed text-muted">
                {project.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {project.techStack.map((tag) => (
                <li
                  key={tag}
                  className="rounded-badge border border-line bg-surface px-2.5 py-1 font-code text-xs text-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Preview visual */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-container-max">
          <div className="relative aspect-video w-full overflow-hidden rounded-card border border-line bg-surface">
            <Image
              src={project.imageSrc}
              alt={project.title}
              fill
              sizes="(min-width: 80rem) 76rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Links & details */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-container-max space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-background/95 p-6 md:flex-row md:items-center md:p-8">
            <h2 className="text-lg font-semibold">Deployment & source</h2>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.links.github}
                className="inline-flex h-11 items-center gap-2 rounded-button border border-line bg-surface px-5 font-code text-xs font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                <Code size={15} />
                Repository
              </a>
              <a
                href={project.links.live}
                className="inline-flex h-11 items-center gap-2 rounded-button bg-primary px-5 font-code text-xs font-semibold text-on-primary transition-colors hover:bg-secondary"
              >
                <Monitor size={15} />
                Live Demo
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-card border border-line bg-background/95 p-8">
              <h2 className="mb-5 flex items-baseline gap-2.5 text-xl font-semibold">
                <span className="font-code text-xs text-primary">01</span>
                <span>Overview</span>
              </h2>
              <div className="space-y-4">
                {project.content.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {project.features && (
              <div className="rounded-card border border-line bg-background/95 p-8">
                <h2 className="mb-5 flex items-baseline gap-2.5 text-xl font-semibold">
                  <span className="font-code text-xs text-primary">02</span>
                  <span>Key features</span>
                </h2>
                <ul className="divide-y divide-line">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 py-3.5 text-muted first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 text-primary shrink-0">
                        <Check size={15} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-code text-xs font-semibold text-foreground transition-colors hover:text-primary"
            >
              All projects
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

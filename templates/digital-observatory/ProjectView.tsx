import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import { ArrowLeft, ArrowRight, Check, Code, Monitor } from "@/components/ui/icons";
import type { ProjectViewProps } from "@/templates/types";

export function ObservatoryProjectView({ project }: ProjectViewProps) {
  return (
    <div className="relative flex flex-col w-full min-h-screen">
      {/* Header */}
      <section className="relative px-6 pt-16 pb-12">
        <div className="mx-auto max-w-container-max">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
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
                  className="glass-surface rounded-badge px-3 py-1 font-code text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Visual */}
      <section className="relative px-6 pb-12">
        <div className="mx-auto max-w-container-max">
          <div className="glass-surface relative aspect-video w-full overflow-hidden rounded-card">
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

      {/* Action panel & details */}
      <section className="relative px-6 pb-24">
        <div className="mx-auto max-w-container-max">
          <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-card p-6 md:flex-row md:items-center md:p-8">
            <div className="flex flex-col gap-1.5 max-w-md">
              <h2 className="text-lg font-semibold">Links & status</h2>
              <p className="text-sm text-muted">
                Source repository, live deployment, and server status.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <VpsStatusTracker className="glass-surface" />

              <a
                href={project.links.github}
                className="glass-surface inline-flex h-11 items-center gap-2 rounded-button px-5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                <Code size={15} />
                Repository
              </a>
              <a
                href={project.links.live}
                className="inline-flex h-11 items-center gap-2 rounded-button bg-primary px-5 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
              >
                <Monitor size={15} />
                Live Demo
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="glass-surface rounded-card p-8">
              <h2 className="mb-5 text-xl font-semibold">About the project</h2>
              <div className="space-y-4">
                {project.content.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {project.features && (
              <div className="glass-surface rounded-card p-8">
                <h2 className="mb-5 text-xl font-semibold">Key features</h2>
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

          <div className="mt-16 flex justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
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

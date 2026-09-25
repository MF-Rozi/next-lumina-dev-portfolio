import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import { ArrowLeft, ArrowRight, Check, Code, Monitor } from "@/components/ui/icons";
import { projects } from "@/config/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Header */}
      <section className="px-6 pt-16 pb-12">
        <div className="mx-auto max-w-container-max">
          <Link
            href="/#projects"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft size={15} />
            Back to projects
          </Link>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-[-0.03em] md:text-5xl">
                {project.title}
              </h1>
              <p className="text-lg leading-relaxed text-muted">
                {project.description}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-1.5 gap-y-2 font-code text-xs text-muted lg:justify-end">
              {project.techStack.map((tag, i) => (
                <li key={tag} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Main visual */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-container-max">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-line">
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

      {/* Action strip */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-container-max">
          <div className="hairline-y flex flex-col items-start justify-between gap-8 py-8 md:flex-row md:items-center">
            <div className="flex flex-col gap-2 max-w-md">
              <h2 className="text-lg font-semibold">Ready to explore?</h2>
              <p className="text-sm text-muted">
                The live deployment and source repository are below, alongside
                current server telemetry.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <VpsStatusTracker />

              <a
                href={project.links.github}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                <Code size={15} />
                Repository
              </a>
              <a
                href={project.links.live}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-background transition-colors hover:bg-secondary"
              >
                <Monitor size={15} />
                Live Demo
              </a>
            </div>
          </div>

          {/* Details */}
          <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-2">
            <div>
              <h2 className="mb-6 text-xl font-semibold">About the project</h2>
              <div className="space-y-4">
                {project.content.map((paragraph, index) => (
                  <p key={index} className="leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {project.features && (
              <div>
                <h2 className="mb-6 text-xl font-semibold">Key features</h2>
                <ul className="divide-y divide-line">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 py-3.5 text-muted first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 text-foreground/70 shrink-0">
                        <Check size={15} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Next */}
          <div className="mt-24 flex justify-end">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
            >
              Back to projects
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

import * as React from "react";
import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowRight } from "@/components/ui/icons";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import type { HomeViewProps } from "@/templates/types";

export function PrecisionGridHomeView({
  site,
  featuredProjects,
  totalProjectsCount,
}: HomeViewProps) {
  const hasMoreProjects = totalProjectsCount > featuredProjects.length;

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative px-6 pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8 max-w-3xl">
            <div className="mb-8 flex items-center gap-2.5">
              <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span className="data-label">
                {site.name} · {site.role} · Available for new opportunities
              </span>
            </div>

            <h1 className="text-display-xl font-bold leading-[1.08] tracking-[-0.03em] mb-8">
              {site.hero.titleHighlight} {site.hero.titleMain}
            </h1>

            <p className="mb-10 max-w-xl text-lg leading-relaxed text-muted">
              {site.hero.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-7 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-button border border-line px-7 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Telemetry / metadata column */}
          <div className="lg:col-span-4 flex flex-col justify-end gap-8">
            <VpsStatusTracker />
            <dl className="hairline-y divide-y divide-line">
              {site.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <dt className="text-sm text-muted">{stat.label}</dt>
                  <dd className="data-value shrink-0 whitespace-nowrap text-right text-base font-medium">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="hairline-y px-6 py-24">
        <div className="mx-auto max-w-container-max">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <h2 className="md:col-span-4 text-2xl font-semibold tracking-[-0.02em]">
              About
            </h2>
            <p className="md:col-span-8 text-lg leading-relaxed text-muted max-w-2xl">
              {site.aboutMe}
            </p>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="px-6 py-24">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex items-baseline justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">Stack</h2>
            <span className="data-label">
              {site.techStack.length} tools in daily rotation
            </span>
          </div>

          <ul className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4">
            {site.techStack.map((tech) => (
              <li
                key={tech.name}
                className="border-r border-b border-line px-4 py-4 text-sm font-medium text-foreground"
              >
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="hairline-t px-6 py-24">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex items-baseline justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Featured Work
            </h2>
            <span className="data-label">
              Showing {featuredProjects.length} of {totalProjectsCount} projects
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                title={project.title}
                description={project.description}
                imageSrc={project.imageSrc}
                techStack={project.techStack}
                href={`/projects/${project.slug}`}
              />
            ))}
          </div>

          {hasMoreProjects && (
            <div className="mt-10 flex justify-end">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-button border border-line px-5 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                View all {totalProjectsCount} projects
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="hairline-t px-6 py-28">
        <div className="mx-auto flex max-w-container-max flex-col gap-8 md:grid md:grid-cols-12">
          <h2 className="md:col-span-7 text-3xl font-semibold leading-tight tracking-[-0.02em]">
            Get in Touch
          </h2>
          <div className="md:col-span-5 flex flex-col gap-6">
            <p className="text-muted leading-relaxed">
              Open to full-time roles, freelance work, and technical
              collaborations. The fastest route is a direct email.
            </p>
            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-7 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
              >
                Email Me
              </a>
              <span className="data-value text-sm">{site.email}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

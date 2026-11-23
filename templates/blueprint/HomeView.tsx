import * as React from "react";
import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowRight } from "@/components/ui/icons";
import type { HomeViewProps } from "@/templates/types";

export function BlueprintHomeView({
  site,
  featuredProjects,
  totalProjectsCount,
}: HomeViewProps) {
  const hasMoreProjects = totalProjectsCount > featuredProjects.length;

  return (
    <div className="blueprint-grid flex flex-col w-full">
      {/* Hero */}
      <section className="px-6 pt-24 pb-20 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-container-max rounded-card border border-line bg-background/90 p-8 md:p-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-8 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-badge border border-line bg-surface px-3 py-1 font-code text-xs text-foreground">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Available
                </span>
                <span className="data-label">
                  {site.name} / {site.role}
                </span>
              </div>

              <h1 className="text-display-xl mb-6 font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
                {site.hero.titleHighlight} {site.hero.titleMain}
              </h1>

              <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
                {site.hero.bio}
              </p>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-7 font-code text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center rounded-button border border-line bg-surface px-7 font-code text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
                >
                  Contact
                </a>
              </div>
            </div>

            {/* Compact overview card */}
            <div className="lg:col-span-4 flex flex-col self-start rounded-card border border-line bg-surface/80 p-6">
              <div className="mb-5 border-b border-line pb-3">
                <span className="font-code text-xs font-semibold text-foreground">
                  Overview
                </span>
              </div>

              <dl className="divide-y divide-line">
                {site.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="font-code text-xs text-muted">{stat.label}</dt>
                    <dd className="data-value shrink-0 whitespace-nowrap text-right text-sm font-semibold">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 01 About */}
      <section id="about" className="hairline-t px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="grid grid-cols-1 gap-8 rounded-card border border-line bg-background/90 p-8 md:grid-cols-12 md:p-10">
            <h2 className="md:col-span-4 flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.02em]">
              <span className="font-code text-sm text-primary">01</span>
              <span>About</span>
            </h2>
            <p className="md:col-span-8 text-lg leading-relaxed text-muted">
              {site.aboutMe}
            </p>
          </div>
        </div>
      </section>

      {/* 02 Stack */}
      <section id="stack" className="hairline-t px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-8 flex items-baseline justify-between gap-6">
            <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.02em]">
              <span className="font-code text-sm text-primary">02</span>
              <span>Stack</span>
            </h2>
            <span className="data-label">{site.techStack.length} tools</span>
          </div>

          <ul className="grid grid-cols-2 rounded-card border-t border-l border-line bg-background/90 sm:grid-cols-3 lg:grid-cols-4">
            {site.techStack.map((tech, index) => (
              <li
                key={tech.name}
                className="flex items-baseline justify-between gap-3 border-r border-b border-line px-4 py-4"
              >
                <span className="text-sm font-medium text-foreground">
                  {tech.name}
                </span>
                <span className="font-code text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 03 Featured Projects */}
      <section id="projects" className="hairline-t px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-8 flex items-baseline justify-between gap-6">
            <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.02em]">
              <span className="font-code text-sm text-primary">03</span>
              <span>Featured Work</span>
            </h2>
            <span className="data-label">
              {featuredProjects.length} of {totalProjectsCount} projects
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
                className="bg-background/95"
              />
            ))}
          </div>

          {hasMoreProjects && (
            <div className="mt-10 flex justify-end">
              <Link
                href="/projects"
                className="inline-flex h-11 items-center gap-2 rounded-button border border-line bg-background/95 px-5 font-code text-xs font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                View all projects ({totalProjectsCount})
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 04 Contact */}
      <section id="contact" className="hairline-t px-6 py-24">
        <div className="mx-auto max-w-container-max rounded-card border border-line bg-background/95 p-8 md:p-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <h2 className="flex items-baseline gap-3 text-3xl font-semibold tracking-[-0.02em]">
                <span className="font-code text-base text-primary">04</span>
                <span>Contact</span>
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                Open to full-time engineering roles, freelance work, and
                technical collaborations.
              </p>
            </div>
            <div className="md:col-span-5 flex flex-col items-start gap-4 md:items-end">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-7 font-code text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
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

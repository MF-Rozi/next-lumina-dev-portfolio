import * as React from "react";
import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ArrowRight } from "@/components/ui/icons";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import type { HomeViewProps } from "@/templates/types";

export function ObservatoryHomeView({
  site,
  featuredProjects,
  totalProjectsCount,
}: HomeViewProps) {
  const hasMoreProjects = totalProjectsCount > featuredProjects.length;

  return (
    <div className="relative flex flex-col w-full">
      {/* Centered Hero */}
      <section className="relative px-6 pt-24 pb-20 md:pt-32 md:pb-24">
        <div className="mx-auto flex max-w-container-max flex-col items-center text-center">
          <div className="glass-surface mb-8 inline-flex items-center gap-2.5 rounded-badge px-4 py-1.5">
            <span className="inline-flex h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="data-label">
              {site.name} · {site.role} · Available for new opportunities
            </span>
          </div>

          <h1 className="text-display-xl mb-8 max-w-4xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
            {site.hero.titleHighlight} {site.hero.titleMain}
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted">
            {site.hero.bio}
          </p>

          <div className="mb-10 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-8 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="glass-surface inline-flex h-12 items-center justify-center rounded-button px-8 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
            >
              Get in Touch
            </a>
          </div>

          <VpsStatusTracker className="glass-surface" />
        </div>
      </section>

      {/* About + Compact Metadata Strip */}
      <section id="about" className="relative px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex flex-col items-center text-center">
            <h2 className="mb-5 text-3xl font-bold tracking-[-0.02em]">
              About
            </h2>
            <p className="max-w-3xl text-lg leading-relaxed text-muted">
              {site.aboutMe}
            </p>
          </div>

          <dl className="glass-surface mx-auto grid max-w-3xl grid-cols-1 divide-y divide-line rounded-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {site.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1 px-6 py-5 text-center"
              >
                <dt className="data-label">{stat.label}</dt>
                <dd className="data-value whitespace-nowrap text-base font-semibold text-foreground">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="relative px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex flex-col items-center text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-[-0.02em]">
              Stack
            </h2>
            <span className="data-label">{site.techStack.length} tools</span>
          </div>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {site.techStack.map((tech) => (
              <li
                key={tech.name}
                className="glass-surface gem-border flex items-center justify-center rounded-card px-4 py-5 text-center text-sm font-medium text-foreground"
              >
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured Work */}
      <section id="projects" className="relative px-6 py-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.02em]">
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
                className="glass-surface gem-border"
              />
            ))}
          </div>

          {hasMoreProjects && (
            <div className="mt-12 flex justify-center">
              <Link
                href="/projects"
                className="glass-surface gem-border inline-flex h-11 items-center gap-2 rounded-button px-6 text-sm font-semibold text-foreground"
              >
                View all {totalProjectsCount} projects
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Contact Panel */}
      <section id="contact" className="relative px-6 py-24">
        <div className="mx-auto max-w-container-max">
          <div className="glass-panel rounded-card p-10 text-center md:p-16">
            <h2 className="mb-4 text-3xl font-bold tracking-[-0.02em]">
              Get in Touch
            </h2>
            <p className="mx-auto mb-8 max-w-xl leading-relaxed text-muted">
              Open to full-time roles, freelance work, and technical
              collaborations.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center justify-center rounded-button bg-primary px-8 text-sm font-semibold text-on-primary transition-colors hover:bg-secondary"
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

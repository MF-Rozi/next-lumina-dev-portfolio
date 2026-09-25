import * as React from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative px-6 pt-32 pb-28 md:pt-40 md:pb-36">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8 max-w-3xl">
            <div className="mb-10 flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="data-label">
                {siteConfig.name} · {siteConfig.role} · Available for new
                opportunities
              </span>
            </div>

            <h1 className="text-display-xl font-bold leading-[1.08] tracking-[-0.03em] mb-8">
              {siteConfig.hero.titleHighlight} {siteConfig.hero.titleMain}
            </h1>

            <p className="mb-10 max-w-xl text-lg leading-relaxed text-muted">
              {siteConfig.hero.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-sm font-semibold text-background transition-colors hover:bg-secondary"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-md border border-line px-7 text-sm font-semibold text-foreground transition-colors hover:border-line-strong"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Telemetry / metadata column */}
          <div className="lg:col-span-4 flex flex-col justify-end gap-8">
            <VpsStatusTracker />
            <dl className="hairline-y divide-y divide-line">
              {siteConfig.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <dt className="text-sm text-muted">{stat.label}</dt>
                  <dd className="data-value text-lg font-medium">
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
              {siteConfig.aboutMe}
            </p>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section id="stack" className="px-6 py-24">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 flex items-baseline justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Stack
            </h2>
            <span className="data-label">
              {siteConfig.techStack.length} tools in daily rotation
            </span>
          </div>

          <ul className="grid grid-cols-2 border-t border-l border-line sm:grid-cols-3 lg:grid-cols-4">
            {siteConfig.techStack.map((tech) => (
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
              {siteConfig.projects.length} selected cases
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {siteConfig.projects.map((project) => (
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
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="hairline-t px-6 py-28">
        <div className="mx-auto flex max-w-container-max flex-col gap-8 md:grid md:grid-cols-12">
          <h2 className="md:col-span-7 text-3xl font-semibold leading-tight tracking-[-0.02em]">
            Build something with me
          </h2>
          <div className="md:col-span-5 flex flex-col gap-6">
            <p className="text-muted leading-relaxed">
              Open to full-time roles, freelance engagements and interesting
              technical conversations. The fastest route is a direct email.
            </p>
            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-sm font-semibold text-background transition-colors hover:bg-secondary"
              >
                Start a Conversation
              </a>
              <span className="data-value text-sm">{siteConfig.email}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

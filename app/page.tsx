import * as React from "react";
import Image from "next/image";
import { ProjectCard } from "@/components/ui/ProjectCard";

export default function Home() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Background Orbs */}
      <div className="bg-orb top-[-10%] -left-20 h-[500px] w-[500px]" />
      <div className="bg-orb top-[40%] -right-20 h-[600px] w-[600px] opacity-10" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="mx-auto max-w-container-max flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-surface border-primary/20 mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-foreground/80">
              Available for new opportunities
            </span>
          </div>

          <h1 className="text-display-xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Crafting Digital Experiences
            </span>
            <br />
            <span className="text-foreground">with Precision & Purpose</span>
          </h1>

          <p className="text-lg text-foreground/60 max-w-2xl mb-12">
            Full-stack developer specializing in building high-performance,
            visually stunning applications with Next.js and Tailwind CSS.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#projects" 
              className="h-12 flex items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 active:scale-95"
            >
              Explore Projects
            </a>
            <a 
              href="#contact" 
              className="h-12 flex items-center justify-center rounded-full glass-surface px-8 text-sm font-bold text-foreground hover:bg-surface/60 transition-all active:scale-95"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-surface/20">
        <div className="mx-auto max-w-container-max">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">About Me</h2>
            <p className="text-lg text-foreground/60 max-w-3xl leading-relaxed">
              I am a passionate Full-Stack Developer dedicated to crafting high-performance, 
              scalable web applications. My approach combines technical precision with a 
              strong focus on user experience, ensuring every line of code serves a 
              meaningful purpose in the digital landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Projects Completed", value: "12+", icon: "analytics" },
              { label: "GitHub Streak", value: "45 Days", icon: "bolt" },
              { label: "Academic Excellence", value: "3.9/4.0 GPA", icon: "school" },
            ].map((stat) => (
              <div key={stat.label} className="glass-surface p-8 rounded-2xl flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-primary text-4xl mb-4">
                  {stat.icon}
                </span>
                <span className="text-3xl font-bold text-foreground mb-2">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-foreground/50 uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className="py-24 px-6">
        <div className="mx-auto max-w-container-max">
          <h2 className="text-3xl font-bold text-center mb-16">Powering My Workflow</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "React", "Next.js", "TypeScript", "Tailwind", "Node.js", "PostgreSQL",
              "Vercel", "Docker", "Figma", "Git", "Redis", "Python"
            ].map((tech) => (
              <div 
                key={tech} 
                className="group glass-surface p-6 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-foreground/5 rounded-xl flex items-center justify-center grayscale group-hover:grayscale-0 group-hover:bg-primary/10 transition-all">
                  {/* Icon Placeholder */}
                  <span className="material-symbols-outlined text-foreground/40 group-hover:text-primary">
                    terminal
                  </span>
                </div>
                <span className="text-xs font-bold text-foreground/50 group-hover:text-foreground transition-colors uppercase tracking-widest">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-24 px-6 bg-surface/20">
        <div className="mx-auto max-w-container-max">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-4">Featured Work</h2>
              <p className="text-foreground/60 max-w-md">
                A selection of high-impact projects built with modern technology stacks.
              </p>
            </div>
            <a href="#" className="hidden sm:flex items-center gap-2 text-sm font-bold text-primary hover:underline">
              View All Archive
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProjectCard
              title="Lumina Analytics"
              description="A real-time data visualization platform for monitoring complex system metrics with sub-second latency."
              imageSrc="/globe.svg" // Placeholder
              techStack={["Next.js 16", "TypeScript", "Redis"]}
              href="/projects/lumina-analytics"
            />
            <ProjectCard
              title="Aura Commerce"
              description="Modern headless e-commerce solution featuring AI-driven product recommendations and seamless checkout."
              imageSrc="/window.svg" // Placeholder
              techStack={["React 19", "Tailwind 4", "Node.js"]}
              href="#"
            />
            <ProjectCard
              title="Nexus Dashboard"
              description="Centralized command center for managing multi-cloud infrastructure and serverless workloads."
              imageSrc="/next.svg" // Placeholder
              techStack={["TypeScript", "Vercel Edge", "Prisma"]}
              href="#"
            />
            <ProjectCard
              title="Pulse Social"
              description="Privacy-focused social networking platform built with decentralized protocols and end-to-end encryption."
              imageSrc="/file.svg" // Placeholder
              techStack={["Next.js", "Zustand", "PostgreSQL"]}
              href="#"
            />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="py-32 px-6">
        <div className="mx-auto max-w-3xl glass-surface p-12 rounded-3xl text-center gem-border relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <h2 className="text-4xl font-bold mb-6">Let&apos;s Build Something Extraordinary</h2>
          <p className="text-lg text-foreground/60 mb-10">
            I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions.
          </p>
          <a 
            href="mailto:contact@mfr.dev" 
            className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-10 text-base font-bold text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 hover:scale-105 active:scale-95"
          >
            Start a Conversation
          </a>
        </div>
      </section>
    </div>
  );
}

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { VpsStatusTracker } from "@/components/domain/vps-tracker/VpsStatusTracker";

export default function ProjectDetail() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="bg-orb top-[-10%] -right-20 h-[500px] w-[500px] opacity-10" />

      {/* Project Header */}
      <section className="pt-24 pb-12 px-6">
        <div className="mx-auto max-w-container-max">
          <Link 
            href="/#projects" 
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground/50 hover:text-primary transition-colors mb-8"
          >
            <span className="material-symbols-outlined text-sm text-primary">arrow_back</span>
            Back to Projects
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Lumina Analytics
              </h1>
              <p className="text-lg text-foreground/60 leading-relaxed">
                A high-performance data visualization platform designed for real-time 
                monitoring of distributed infrastructure. Built to handle millions of 
                events with sub-second latency and precision rendering.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Next.js 16", "Redis", "TypeScript", "Tailwind 4"].map((tag) => (
                <span 
                  key={tag}
                  className="px-4 py-2 rounded-full glass-surface text-xs font-bold uppercase tracking-wider text-primary border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-6">
        <div className="mx-auto max-w-container-max">
          {/* Main Visual */}
          <div className="relative aspect-video w-full rounded-3xl overflow-hidden glass-panel ambient-shadow mb-16 border border-white/5">
            <Image
              src="/globe.svg" // Placeholder
              alt="Lumina Analytics Dashboard"
              fill
              className="object-cover p-24 opacity-50"
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="flex flex-col items-center text-center p-12">
                  <span className="material-symbols-outlined text-7xl text-primary/20 mb-4 animate-pulse">
                    monitoring
                  </span>
                  <p className="text-foreground/30 font-bold uppercase tracking-[0.2em]">
                    Preview Interface
                  </p>
               </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="glass-surface p-8 rounded-3xl gem-border flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold">Ready to explore?</h3>
              <p className="text-sm text-foreground/50">Check out the live deployment and source code.</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <VpsStatusTracker />
              
              <div className="flex items-center gap-3">
                <a 
                  href="#" 
                  className="h-12 flex items-center justify-center gap-2 rounded-xl glass-surface px-6 text-sm font-bold text-foreground hover:bg-surface/60 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">code</span>
                  Repository
                </a>
                <a 
                  href="#" 
                  className="h-12 flex items-center justify-center gap-2 rounded-xl bg-primary px-8 text-sm font-bold text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">rocket_launch</span>
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24">
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="h-8 w-1 bg-primary rounded-full" />
                Problem Statement
              </h2>
              <p className="text-foreground/70 leading-relaxed">
                Modern infrastructure generates vast amounts of telemetry data that 
                traditional dashboards fail to visualize in real-time. The challenge 
                was to create a system that can aggregate, process, and render this 
                data with minimal overhead and maximum clarity.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="h-8 w-1 bg-primary rounded-full" />
                Key Features
              </h2>
              <ul className="space-y-4">
                {[
                  "Real-time event streaming with WebSocket integration",
                  "Advanced SVG-based data visualization engine",
                  "Serverless edge processing for global low-latency",
                  "Automated alerting and anomaly detection"
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-foreground/70">
                    <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

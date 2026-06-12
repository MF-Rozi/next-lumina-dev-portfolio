"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  techStack: string[];
  href: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  imageSrc,
  techStack,
  href,
  className,
}: ProjectCardProps) {
  return (
    <Link 
      href={href}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl glass-surface gem-border hover-ambient-glow transition-all duration-500 hover:scale-[1.02]",
        className
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
      </div>

      <div className="flex flex-col p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.map((tech) => (
            <span 
              key={tech}
              className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 rounded-md border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-foreground/60 line-clamp-2">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
          View Project
          <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;

"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowRight } from "@/components/ui/icons";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ProjectCardProps {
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
  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>) => {
    const cardList =
      document.querySelectorAll<HTMLAnchorElement>(".project-card-link");
    const index = Array.from(cardList).indexOf(e.currentTarget);
    if (index === -1) return;

    let targetIndex = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetIndex = (index + 1) % cardList.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetIndex = (index - 1 + cardList.length) % cardList.length;
    }

    if (targetIndex !== -1) {
      e.preventDefault();
      cardList[targetIndex].focus();
    }
  };

  return (
    <Link
      href={href}
      onKeyDown={handleKeyDown}
      className={cn(
        "project-card-link group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface/40 transition-colors duration-150 hover:border-line-strong focus-visible:outline-offset-4",
        className
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-surface">
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover saturate-[0.85] transition-[filter] duration-300 group-hover:saturate-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold leading-snug">{title}</h3>
          <span className="font-code text-muted transition-transform duration-150 ease-out group-hover:translate-x-1 group-hover:text-foreground">
            <ArrowRight size={15} />
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-x-1.5 gap-y-1 border-t border-line pt-4 font-code text-xs text-muted">
            {techStack.map((tech, i) => (
              <span key={tech} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">·</span>}
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;

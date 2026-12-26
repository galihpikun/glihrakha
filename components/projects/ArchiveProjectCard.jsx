"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { RetroTitleBar } from "@/components/retro/RetroUI";
import { PixelBrowser } from "@/components/retro/PixelIcons";

export default function ArchiveProjectCard({ project, index }) {
  const numLabel = index < 9 ? `0${index + 1}` : `${index + 1}`;
  const hasLinks = Boolean(project.githubUrl || project.demoUrl);

  return (
    <article
      data-win-accent={project.accent || "lavender"}
      className="retro-window flex flex-col overflow-hidden h-full"
    >
      <RetroTitleBar
        title={`${numLabel} // ${project.file || "project.app"}`}
        icon={<PixelBrowser className="w-3 h-3" />}
        compact
        showMinMax={false}
      />

      {/* Thumbnail */}
      <div className="p-2 bg-[var(--surface-sunken)] border-b-2 border-[var(--border)]">
        <div className="relative w-full aspect-[16/10] overflow-hidden border-2 border-[var(--border)] bg-[var(--ink)]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 flex flex-col justify-between flex-1 gap-3.5">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-lg font-bold text-foreground leading-snug tracking-tight">
            {project.title}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 mt-auto pt-3 border-t-2 border-dashed border-[var(--border-soft)]">
          {/* Tech Tags */}
          {project.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="retro-tag px-1.5 py-0.5 text-[10px]">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Optional Links */}
          {hasLinks && (
            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="retro-btn px-2.5 py-1.5 text-[11px] min-h-[34px] retro-focus"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </Link>
              )}
              {project.demoUrl && (
                <Link
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="retro-btn retro-btn-primary px-2.5 py-1.5 text-[11px] min-h-[34px] retro-focus"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

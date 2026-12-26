"use client";

import dynamic from "next/dynamic";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PixelFolder } from "@/components/retro/PixelIcons";
import { otherProjectsData } from "./otherProjectsData";

const ArchiveProjectCard = dynamic(() => import("./ArchiveProjectCard"));

export default function OtherProjectsDialog({ projects = otherProjectsData }) {
  const count = projects.length;
  const formattedCount = count < 10 ? `0${count}` : `${count}`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="retro-btn px-5 py-3 text-xs sm:text-sm min-h-[44px] retro-focus"
        >
          <PixelFolder className="w-4 h-4 text-[var(--accent)]" />
          <span>Other Projects</span>
          <span
            data-win-accent="yellow"
            className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)]"
          >
            {formattedCount}
          </span>
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        data-win-accent="lavender"
        className="retro-window retro-window-lg flex flex-col w-[calc(100%-1.5rem)] max-w-4xl sm:max-w-4xl max-h-[85vh] p-0 gap-0 overflow-hidden rounded-[2px] border-2 border-[var(--border)] bg-[var(--card)] text-foreground"
      >
        {/* Classic Windows Title Bar (fixed at top while body scrolls) */}
        <div className="retro-titlebar px-2.5 sm:px-3 py-2 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PixelFolder className="w-4 h-4" />
            <span className="font-pixel text-[11px] sm:text-xs tracking-wide truncate">
              OTHER_PROJECTS.EXE
            </span>
          </div>

          {/* Window Controls: decorative Min/Max + working Close */}
          <div className="inline-flex items-center gap-1 shrink-0">
            <span className="retro-win-ctrl" aria-hidden="true">
              <span className="block w-2 h-[2px] bg-current translate-y-[3px]" />
            </span>
            <span className="retro-win-ctrl" aria-hidden="true">
              <span className="block w-2 h-2 border-[1.5px] border-t-[2.5px] border-current" />
            </span>
            <DialogClose
              className="retro-win-ctrl retro-win-ctrl-close font-bold text-[10px] retro-focus"
              aria-label="Close Other Projects dialog"
            >
              ×
            </DialogClose>
          </div>
        </div>

        {/* Fixed Dialog Header */}
        <DialogHeader className="px-4 sm:px-6 py-4 bg-[var(--card)] border-b-2 border-[var(--border)] shrink-0 text-left gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DialogTitle className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-none">
              Other Projects
            </DialogTitle>
            <span
              data-win-accent="mint"
              className="inline-flex items-center px-2 py-0.5 border-2 border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)] font-pixel text-[9px] tracking-wider shadow-[2px_2px_0_var(--bevel-deep)]"
            >
              PROJECT ARCHIVE
            </span>
          </div>
          <DialogDescription className="font-mono text-xs text-muted-foreground">
            A collection of other projects I&apos;ve built.
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable Project Cards Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 bg-[var(--surface-sunken)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {projects.map((project, idx) => (
              <ArchiveProjectCard
                key={project.id}
                project={project}
                index={idx}
              />
            ))}
          </div>
        </div>

        {/* Retro Desktop Status Bar Footer */}
        <div className="retro-statusbar px-3 sm:px-4 py-2 flex items-center justify-between gap-2 shrink-0 flex-wrap">
          <span className="font-semibold text-foreground">
            {formattedCount} ITEMS LOADED
          </span>
          <span className="font-pixel text-[9px] tracking-wider">
            ESC TO CLOSE
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { Calendar } from "lucide-react";
import {
  PixelBriefcase,
  PixelDoc,
  PixelTerminal,
} from "@/components/retro/PixelIcons";

export default function ExperienceDetails({ experience }) {
  if (!experience) return null;

  return (
    <div className="retro-window p-5 sm:p-6 flex flex-col gap-5 animate-in fade-in duration-200">
      {/* Header: Role, Company & Period */}
      <div className="flex flex-col gap-2 pb-4 border-b-2 border-dashed border-[var(--border-soft)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-pixel text-xs text-[var(--accent)] tracking-wide">
            {experience.company}
          </span>

          <span className="retro-tag px-2.5 py-1 text-[11px] font-semibold">
            <Calendar className="w-3 h-3 text-[var(--accent)]" aria-hidden="true" />
            <span>{experience.period}</span>
          </span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
          {experience.role}
        </h3>
      </div>

      {/* Description: What I Did */}
      <div className="flex flex-col gap-2">
        <span className="font-pixel text-[10px] text-[var(--accent)] tracking-wider flex items-center gap-1.5">
          <PixelBriefcase className="w-3.5 h-3.5" />
          <span>SCOPE OF WORK</span>
        </span>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {experience.description}
        </p>
      </div>

      {/* Learning & Takeaways */}
      <div className="retro-inset p-4 flex flex-col gap-2">
        <span className="font-pixel text-[10px] text-[var(--accent-pink-text)] tracking-wider flex items-center gap-1.5">
          <PixelDoc className="w-3.5 h-3.5" />
          <span>KEY LEARNING &amp; IMPACT</span>
        </span>
        <p className="text-xs sm:text-sm text-foreground leading-relaxed">
          {experience.learning}
        </p>
      </div>

      {/* Technologies & Arsenal */}
      <div className="flex flex-col gap-2.5 pt-1">
        <span className="font-pixel text-[10px] text-muted-foreground tracking-wider flex items-center gap-1.5">
          <PixelTerminal className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span>TECHNOLOGIES &amp; TOOLS</span>
        </span>
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="retro-tag px-2.5 py-1 text-[11px] font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

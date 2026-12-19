"use client";

import dynamic from "next/dynamic";
import {
  RetroWindow,
  RetroSectionHeader,
} from "@/components/retro/RetroUI";
import {
  PixelCode,
  PixelPalette,
  PixelPhone,
  PixelDatabase,
  PixelTerminal,
} from "@/components/retro/PixelIcons";
import Shuffle from "@/components/Shuffle";

const AnimatedContent = dynamic(() => import("@/components/AnimatedContent"), {
  ssr: false,
});

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24">
      <AnimatedContent
        distance={50}
        direction="vertical"
        reverse={false}
        duration={0.6}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.08}
        delay={0}
      >
        <div className="px-5 sm:px-6 md:px-16 lg:px-20 max-w-7xl mx-auto flex flex-col gap-8">
          {/* Header */}
          <RetroSectionHeader
            eyebrow="03 // TECHNICAL ARSENAL"
            titleContent={
              <span className="flex flex-wrap items-baseline gap-x-2.5">
                <Shuffle
                  text="Technical"
                  tag="span"
                  textAlign="left"
                  duration={0.35}
                  shuffleTimes={1}
                  stagger={0.03}
                  threshold={0.05}
                  rootMargin="0px"
                  triggerOnce={true}
                  respectReducedMotion={true}
                  triggerOnHover={true}
                  className="font-display font-bold tracking-tight text-foreground"
                  style={{
                    textTransform: "none",
                    fontSize: "inherit",
                    lineHeight: "inherit",
                  }}
                />
                <span className="text-[var(--accent)] underline decoration-4 decoration-[var(--accent-pink)] underline-offset-4">
                  <Shuffle
                    text="Arsenal"
                    tag="span"
                    textAlign="left"
                    duration={0.38}
                    shuffleTimes={1}
                    stagger={0.035}
                    threshold={0.05}
                    rootMargin="0px"
                    triggerOnce={true}
                    respectReducedMotion={true}
                    triggerOnHover={true}
                    className="font-display font-bold tracking-tight text-[var(--accent)]"
                    style={{
                      textTransform: "none",
                      fontSize: "inherit",
                      lineHeight: "inherit",
                    }}
                  />
                </span>
              </span>
            }
            description="A curated display of architectural, engineering, and design capabilities."
            accent="cyan"
          />

          {/* Grid — exact 12-col arrangement (7 + 5, 4 + 4 + 4) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* 01. Web Development (Featured Card - 7 cols) */}
            <RetroWindow
              accent="cyan"
              title="01_WebDev.exe"
              icon={<PixelCode className="w-3.5 h-3.5" />}
              titleRight={
                <span className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                  FULL-STACK
                </span>
              }
              className="md:col-span-7 min-h-[280px]"
              bodyClassName="p-6 md:p-7 flex flex-col justify-between gap-6 relative"
              statusBar={
                <>
                  <span>PRIMARY ARCHITECTURE</span>
                  <span>6 MODULES</span>
                </>
              }
            >
              <div className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-[var(--accent)] tracking-wider">
                  PRIMARY ARCHITECTURE
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Web Development
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl">
                  Building robust web platforms from scalable API backends to
                  fluid interactive client interfaces using{" "}
                  <span className="text-foreground font-semibold underline decoration-2 decoration-[var(--accent-cyan)]">
                    React
                  </span>
                  ,{" "}
                  <span className="text-foreground font-semibold underline decoration-2 decoration-[var(--accent-cyan)]">
                    Nest
                  </span>
                  ,{" "}
                  <span className="text-foreground font-semibold underline decoration-2 decoration-[var(--accent-cyan)]">
                    Express
                  </span>
                  , and{" "}
                  <span className="text-foreground font-semibold underline decoration-2 decoration-[var(--accent-cyan)]">
                    Go-Lang
                  </span>
                  .
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "Next.js",
                    "Express",
                    "NestJS",
                    "Go-Lang",
                    "Tailwind CSS",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="retro-tag px-2.5 py-1 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </RetroWindow>

            {/* 02. UI/UX Design (5 cols) */}
            <RetroWindow
              accent="pink"
              title="02_UIUX_Studio.app"
              icon={<PixelPalette className="w-3.5 h-3.5" />}
              titleRight={
                <span className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                  FIGMA
                </span>
              }
              className="md:col-span-5 min-h-[280px]"
              bodyClassName="p-6 md:p-7 flex flex-col justify-between gap-6"
              statusBar={
                <>
                  <span>VISUAL ERGONOMICS</span>
                  <span>4 TOOLS</span>
                </>
              }
            >
              <div className="flex flex-col gap-2">
                <span className="font-pixel text-[10px] text-[var(--accent-pink-text)] tracking-wider">
                  VISUAL ERGONOMICS
                </span>
                <h3 className="font-display text-3xl font-bold text-foreground tracking-tight">
                  UI/UX Design
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Crafting precise user interfaces and design systems with{" "}
                  <span className="text-foreground font-semibold">Figma</span>.
                  Focused on high contrast, usability, and intuitive layout
                  hierarchy.
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Figma",
                    "Wireframing",
                    "Design Systems",
                    "Prototyping",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="retro-tag px-2.5 py-1 text-[11px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </RetroWindow>

            {/* 03. Mobile Apps (4 cols) */}
            <RetroWindow
              accent="yellow"
              title="03_Mobile.exe"
              icon={<PixelPhone className="w-3.5 h-3.5" />}
              compactTitle
              showMinMax={false}
              className="md:col-span-4 min-h-[220px]"
              bodyClassName="p-5 flex flex-col justify-between gap-4"
              statusBar={<span>EXPO / FLUTTER</span>}
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Mobile Apps
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Developing cross-platform mobile experiences using{" "}
                  <span className="text-foreground font-semibold">
                    React Expo
                  </span>{" "}
                  and native fundamentals in{" "}
                  <span className="text-foreground font-semibold">Flutter</span>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-[var(--border-soft)]">
                {["React Native", "Expo", "Flutter"].map((t) => (
                  <span key={t} className="retro-tag px-2 py-0.5 text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </RetroWindow>

            {/* 04. Database Management (4 cols) */}
            <RetroWindow
              accent="lavender"
              title="04_Database.db"
              icon={<PixelDatabase className="w-3.5 h-3.5" />}
              compactTitle
              showMinMax={false}
              className="md:col-span-4 min-h-[220px]"
              bodyClassName="p-5 flex flex-col justify-between gap-4"
              statusBar={<span>SQL ARCHITECTURE</span>}
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Database Management
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Structuring normalized relational databases, DDL/DML queries,
                  and schema optimizations via{" "}
                  <span className="text-foreground font-semibold">MySQL</span>{" "}
                  &amp;{" "}
                  <span className="text-foreground font-semibold">
                    PostgreSQL
                  </span>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-[var(--border-soft)]">
                {["MySQL", "PostgreSQL", "Prisma ORM"].map((t) => (
                  <span key={t} className="retro-tag px-2 py-0.5 text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </RetroWindow>

            {/* 05. General Knowledge & English (4 cols) */}
            <RetroWindow
              accent="mint"
              title="05_Comms.txt"
              icon={<PixelTerminal className="w-3.5 h-3.5" />}
              compactTitle
              showMinMax={false}
              className="md:col-span-4 min-h-[220px]"
              bodyClassName="p-5 flex flex-col justify-between gap-4"
              statusBar={<span>ENGLISH C1</span>}
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  General &amp; English
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Fluent technical communication in{" "}
                  <span className="text-[var(--accent)] font-semibold">
                    English
                  </span>
                  , paired with strong foundational logic in mathematics and
                  analytical subjects.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-[var(--border-soft)]">
                {["English C1", "Problem Solving", "Logic"].map((t) => (
                  <span key={t} className="retro-tag px-2 py-0.5 text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </RetroWindow>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

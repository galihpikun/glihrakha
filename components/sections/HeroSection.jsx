"use client";

import dynamic from "next/dynamic";
import Loop from "@/components/Loop";
import { RetroWindow } from "@/components/retro/RetroUI";
import { PixelComputer, PixelImage } from "@/components/retro/PixelIcons";

const AnimatedContent = dynamic(() => import("@/components/AnimatedContent"), {
  ssr: false,
});

export default function HeroSection() {
  return (
    <section id="home" className="pt-24 md:pt-32 lg:pt-36 pb-10">
      <AnimatedContent
        distance={50}
        direction="vertical"
        reverse={false}
        duration={0.6}
        ease="power3.out"
        initialOpacity={0}
        animateOpacity
        scale={1}
        threshold={0.05}
        delay={0}
        className="flex flex-col"
      >
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 md:px-16 lg:px-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-12">
          {/* Left Headline Area — Retro Welcome Window Panel */}
          <div className="flex flex-col gap-5 max-w-2xl w-full">
            <RetroWindow
              accent="pink"
              title="WELCOME.EXE // DEPOK, ID"
              icon={<PixelComputer className="w-3.5 h-3.5" />}
              large
              bodyClassName="p-5 sm:p-7 md:p-8 flex flex-col gap-5"
              statusBar={
                <>
                  <span className="font-mono text-[11px] font-medium text-foreground">
                    GALIH RAKHASIWI
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-pixel text-[9px] text-[var(--accent)]">
                    <span
                      className="w-2 h-2 border border-[var(--border)] bg-[var(--accent-fill)] inline-block"
                      aria-hidden="true"
                    />
                    AVAILABLE FOR COLLAB
                  </span>
                </>
              }
            >
              {/* Main Display Typography */}
              <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.2rem] text-foreground font-bold text-left leading-[0.94] tracking-tight">
                I&apos;m a Software <br />
                <span className="text-[var(--accent)] underline decoration-[6px] decoration-[var(--accent-pink)] underline-offset-8">
                  Engineer.
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-muted-foreground font-normal leading-relaxed max-w-lg mt-2">
                Full-stack student developer at SMK Taruna Bhakti. Building
                resilient web systems, clean relational databases, and
                responsive digital interfaces.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
                <a
                  href="#projects"
                  className="retro-btn retro-btn-primary px-5 py-3 min-h-[44px] retro-focus"
                >
                  <span>Explore Works</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#about"
                  className="retro-btn px-5 py-3 min-h-[44px] retro-focus"
                >
                  <span>About Me</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </RetroWindow>
          </div>

          {/* Right Photo & Bio Card — Desktop Media Viewer Window */}
          <div className="flex flex-col items-start lg:items-end gap-3.5 w-full sm:w-auto self-center lg:self-auto">
            <RetroWindow
              accent="cyan"
              title="ROSS.AVATAR"
              icon={<PixelImage className="w-3.5 h-3.5" />}
              large
              className="w-64 sm:w-68 md:w-72 retro-bob"
              bodyClassName="p-2.5 bg-[var(--surface-sunken)]"
              statusBar={
                <>
                  <span className="font-mono text-[10px] font-semibold text-foreground">
                    SYS_OPERATOR
                  </span>
                  <span className="font-pixel text-[9px] text-[var(--accent)]">
                    2026.BUILD
                  </span>
                </>
              }
            >
              <div className="relative overflow-hidden border-2 border-[var(--border)] bg-[var(--ink)] aspect-[3/4] w-full group">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  src="/images/ross.jpeg"
                  alt="Ross - Galih Rakha Avatar"
                  width="288"
                  height="384"
                  fetchPriority="high"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 border-2 border-[var(--border)] bg-[var(--accent-yellow)] text-[#1c163a] font-pixel text-[9px] shadow-[2px_2px_0_var(--bevel-deep)]">
                  #01
                </div>
              </div>
            </RetroWindow>

            <div className="retro-inset px-3 py-2 w-full max-w-xs text-left lg:text-right font-mono text-xs text-muted-foreground leading-relaxed">
              Building high-performance web systems and full-stack applications.
              <br />
              <span className="text-[var(--accent)] font-semibold">
                Scroll down to explore works.
              </span>
            </div>
          </div>
        </div>

        {/* Marquee Technology Loop */}
        <div className="mt-14 md:mt-20 border-y-2 border-[var(--border)] shadow-[inset_0_2px_0_var(--bevel-light),inset_0_-2px_0_var(--bevel-shade)]">
          <Loop />
        </div>
      </AnimatedContent>
    </section>
  );
}

"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import PopCultureSection from "@/components/pop-culture/PopCultureSection";
import {
  RetroWindow,
  RetroSectionHeader,
} from "@/components/retro/RetroUI";
import {
  PixelUser,
  PixelImage,
  PixelDoc,
} from "@/components/retro/PixelIcons";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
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
          <RetroSectionHeader
            eyebrow="02 // ABOUT ME"
            title="Who"
            highlight="Am I?"
            accent="lavender"
            showBorder={false}
          />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* LEFT: Spec Card + CV Download + Photo */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Profile Card / Data Spec */}
              <RetroWindow
                accent="lavender"
                title="PROFILE_SPEC.SYS"
                icon={<PixelUser className="w-3.5 h-3.5" />}
                bodyClassName="p-4 sm:p-5 flex flex-col gap-3"
                statusBar={
                  <>
                    <span>SYSTEM_PROPERTIES</span>
                    <span className="font-pixel text-[9px] text-[var(--accent)]">
                      VERIFIED 2026
                    </span>
                  </>
                }
              >
                <div className="retro-inset p-3.5 flex flex-col gap-2.5 font-mono text-xs md:text-sm">
                  <div className="flex justify-between items-center gap-3 border-b border-dashed border-[var(--border-soft)] pb-2">
                    <span className="text-muted-foreground">Legal Name</span>
                    <span className="text-foreground font-semibold text-right">
                      Galih Rakhasiwi P. K.
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 border-b border-dashed border-[var(--border-soft)] pb-2">
                    <span className="text-muted-foreground">Institution</span>
                    <span className="text-foreground font-semibold text-right">
                      SMK Taruna Bhakti
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 border-b border-dashed border-[var(--border-soft)] pb-2">
                    <span className="text-muted-foreground">Origin</span>
                    <span className="text-foreground font-semibold text-right">
                      Jakarta, Indonesia
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3">
                    <span className="text-muted-foreground">Age</span>
                    <span className="text-foreground font-semibold text-right">
                      17 Years Old
                    </span>
                  </div>
                </div>
              </RetroWindow>

              {/* Download CV Action */}
              <a
                href="#contact"
                className="retro-btn retro-btn-primary w-full justify-between py-3.5 px-5 text-xs uppercase tracking-wider min-h-[48px] retro-focus"
              >
                <span className="flex items-center gap-2">
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Curriculum Vitae [PDF]</span>
                </span>
                <span className="text-base" aria-hidden="true">
                  ↓
                </span>
              </a>

              {/* Image Container */}
              <RetroWindow
                accent="peach"
                title="PROFILE_PHOTO.RAW"
                icon={<PixelImage className="w-3.5 h-3.5" />}
                bodyClassName="p-2.5 bg-[var(--surface-sunken)]"
                statusBar={
                  <>
                    <span>2026.IMG</span>
                    <span>JPEG / COVER</span>
                  </>
                }
              >
                <div className="relative overflow-hidden border-2 border-[var(--border)] bg-[var(--ink)] group">
                  <Image
                    className="w-full h-64 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    src="/images/lubac.jpeg"
                    alt="Galih Rakhasiwi Portrait"
                    width={480}
                    height={256}
                    sizes="(max-width: 1024px) 100vw, 420px"
                  />
                </div>
              </RetroWindow>
            </div>

            {/* RIGHT: Quotes, Ambition Card, & Personal Favorites */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Paragraph Quote 1 */}
              <RetroWindow
                accent="cyan"
                title="README.TXT"
                icon={<PixelDoc className="w-3.5 h-3.5" />}
                compactTitle
                bodyClassName="p-4 sm:p-5 space-y-4"
              >
                <blockquote className="text-base md:text-lg text-foreground leading-relaxed font-normal retro-inset p-4 border-l-4 border-l-[var(--accent)]">
                  &ldquo;I&apos;m{" "}
                  <span className="font-bold underline decoration-[3px] decoration-[var(--accent-pink)] underline-offset-4">
                    Galih Rakhasiwi Putra Kanaya
                  </span>
                  , a Software Engineering student from SMK Taruna Bhakti. I was
                  born in Jakarta and I&apos;m currently 17 years old.&rdquo;
                </blockquote>

                <blockquote className="text-sm md:text-base text-muted-foreground leading-relaxed font-normal retro-inset p-4 border-l-4 border-l-[var(--accent-lavender)]">
                  &ldquo;My goal is to get rich so that one day I won&apos;t
                  have to reconsider when buying shit. When I&apos;m not coding,
                  I enjoy playing games, watching movies, and listening to
                  music.&rdquo;
                </blockquote>
              </RetroWindow>

              {/* Highlight Card (Discipline & Ambition) */}
              <RetroWindow
                accent="yellow"
                title="DISCIPLINE_AMBITION.MSG"
                titleRight={
                  <span className="font-pixel text-[10px]">#69</span>
                }
                showMinMax={false}
                bodyClassName="p-5 sm:p-6"
              >
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2 tracking-tight">
                  Being an international Pimp.
                </h3>

                <p className="text-sm font-mono text-muted-foreground leading-relaxed">
                  Dedicated to mastering the art of pimping and being a baller
                  that knows no bound, On dat Agent Zero Shi.
                </p>
              </RetroWindow>

              {/* FAVORITES SECTION (Movies, Albums, Anime/Games) */}
              <PopCultureSection />
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

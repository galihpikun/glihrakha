"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { RetroWindow } from "@/components/retro/RetroUI";
import { PixelImage } from "@/components/retro/PixelIcons";

export default function ExperienceGallery({
  company,
  role,
  badge = "EXP // 01",
  images = [],
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const timerRef = useRef(null);

  const isPaused = isHoverPaused || isManualPaused;

  const handleNext = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images.length, isPaused, handleNext]);

  return (
    <RetroWindow
      accent="cyan"
      title={`${badge}: ${company}`}
      icon={<PixelImage className="w-3.5 h-3.5" />}
      titleRight={
        <span className="font-pixel text-[9px]">
          0{currentIndex + 1}/0{images.length}
        </span>
      }
      large
      bodyClassName="p-2.5 bg-[var(--surface-sunken)]"
      statusBar={
        <>
          <span className="font-mono text-[11px] font-semibold text-foreground truncate">
            {role}
          </span>
          <div className="flex items-center gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                type="button"
                aria-label={`Jump to slide ${idx + 1}`}
                className={`h-3 border-2 border-[var(--border)] transition-all retro-focus ${
                  idx === currentIndex
                    ? "w-7 bg-[var(--accent-fill)]"
                    : "w-3 bg-[var(--card)] hover:bg-[var(--secondary)]"
                }`}
              />
            ))}
          </div>
        </>
      }
    >
      <div
        className="relative w-full border-2 border-[var(--border)] overflow-hidden bg-[var(--ink)] aspect-[16/11] sm:aspect-[16/10] lg:aspect-[4/3] min-h-[260px] sm:min-h-[340px]"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocus={() => setIsHoverPaused(true)}
        onBlur={() => setIsHoverPaused(false)}
        aria-label={`${company} image showcase carousel`}
      >
        {images.map((src, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={src + index}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={src}
                alt={`${company} preview ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading={index === 0 ? "eager" : "lazy"}
                className="object-cover"
              />
            </div>
          );
        })}

        {/* Slide Controls */}
        <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5">
          <button
            onClick={handlePrev}
            type="button"
            className="retro-btn w-9 h-9 p-0 retro-focus"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            onClick={() => setIsManualPaused((p) => !p)}
            type="button"
            className="retro-btn w-9 h-9 p-0 retro-focus"
            aria-label={isManualPaused ? "Resume slideshow" : "Pause slideshow"}
            title={isManualPaused ? "Resume slideshow" : "Pause slideshow"}
          >
            {isManualPaused ? (
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
          <button
            onClick={handleNext}
            type="button"
            className="retro-btn w-9 h-9 p-0 retro-focus"
            aria-label="Next image"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </RetroWindow>
  );
}

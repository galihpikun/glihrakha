"use client";

import { useState, useEffect, useRef } from "react";
import VibeGameWindow from "./VibeGameWindow";

export default function VibeLauncher() {
  const [isVisible, setIsVisible] = useState(true);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const timerRef = useRef(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setPrefersReduced(e.matches);
    onChange({ matches: mq.matches });
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isGameOpen) return;
      setIsVisible(false);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsVisible(true);
      }, 900);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timerRef.current);
    };
  }, [isGameOpen]);

  const isShown = isVisible && !isGameOpen;

  const visibilityClass = prefersReduced
    ? isShown
      ? "opacity-100"
      : "opacity-0 pointer-events-none"
    : isShown
    ? "opacity-100 translate-x-0"
    : "opacity-0 translate-x-16 pointer-events-none";

  return (
    <>
      <div
        className={`fixed bottom-6 right-6 z-[90] transition-all duration-300 ease-in-out ${visibilityClass}`}
        style={{ willChange: "transform, opacity" }}
      >
        <button
          onClick={() => {
            setIsGameOpen(true);
            setOpenCount((c) => c + 1);
          }}
          type="button"
          aria-label="Open Vibe Terminal"
          className="w-11 h-11 rounded-full overflow-hidden border-2 border-[var(--border)] bg-[var(--accent-fill)] shadow-[3px_3px_0_var(--bevel-deep)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--bevel-deep)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 retro-focus"
        >
          <img
            src="/images/vibe.jpeg"
            alt="Vibe"
            width="44"
            height="44"
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      <VibeGameWindow
        key={openCount}
        isOpen={isGameOpen}
        onClose={() => setIsGameOpen(false)}
      />
    </>
  );
}

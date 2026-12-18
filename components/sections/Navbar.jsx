"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PixelComputer, PixelFolder } from "@/components/retro/PixelIcons";
import { RetroTitleBar } from "@/components/retro/RetroUI";

const navLinks = [
  { href: "#home", label: "Home", code: "00" },
  { href: "#about", label: "About", code: "01" },
  { href: "#skills", label: "Skills", code: "02" },
  { href: "#projects", label: "Projects", code: "03" },
  { href: "#experience", label: "Experience", code: "04" },
  { href: "#sertifikat", label: "Certificates", code: "05" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* TOP RETRO TASKBAR / MENU BAR */}
      <header className="fixed top-3 left-1/2 -translate-x-1/2 w-[94%] max-w-6xl z-50">
        <nav
          className="retro-taskbar h-14 flex justify-between items-center px-2.5 sm:px-4 gap-2 text-foreground"
          aria-label="Main Navigation"
        >
          {/* Start / Brand Button */}
          <a
            href="#home"
            className="retro-btn retro-btn-primary px-3 py-1.5 text-xs sm:text-sm min-h-[36px] retro-focus shrink-0"
          >
            <PixelComputer className="w-4 h-4" />
            <span className="font-pixel text-[11px] sm:text-xs tracking-wide">
              glihrakha
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1.5 font-mono text-xs font-semibold text-foreground border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--card)] hover:shadow-[inset_1px_1px_0_var(--bevel-light),inset_-1px_-1px_0_var(--bevel-shade)] active:bg-[var(--surface-sunken)] transition-colors retro-focus rounded-[2px]"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right System Tray: Theme Toggle, Contact Button, Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center">
              <ThemeToggle />
            </div>

            <a
              href="#contact"
              className="retro-btn retro-btn-pink px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs min-h-[36px] retro-focus"
            >
              <span>Contact Me</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              type="button"
              className="md:hidden retro-btn w-10 h-10 p-0 retro-focus"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* MOBILE START MENU POPUP */}
      {mobileMenuOpen && (
        <div
          data-win-accent="lavender"
          className="retro-window retro-window-lg fixed top-[74px] left-1/2 -translate-x-1/2 w-[94%] max-w-sm z-40 md:hidden animate-in fade-in slide-in-from-top-2 duration-150 overflow-hidden"
        >
          <RetroTitleBar
            title="START // NAVIGATION.DIR"
            icon={<PixelFolder className="w-3.5 h-3.5" />}
            compact
            showMinMax={false}
          />

          <div className="p-3 flex flex-col gap-2">
            <div className="retro-inset p-1.5 flex flex-col gap-1 font-mono text-sm">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 min-h-[44px] border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-foreground)] transition-colors flex items-center justify-between text-foreground retro-focus"
                >
                  <span className="font-semibold">
                    {item.code} {"//"} {item.label}
                  </span>
                  <span className="font-pixel text-[9px] opacity-75">OPEN</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 min-h-[44px] border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--accent-pink)] hover:text-[#1c163a] dark:hover:text-[#fff8fc] transition-colors flex items-center justify-between text-foreground retro-focus"
              >
                <span className="font-semibold">06 // Contact</span>
                <span className="font-pixel text-[9px] opacity-75">MAIL</span>
              </a>
            </div>

            <div className="pt-1">
              <ThemeToggle isMobile />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

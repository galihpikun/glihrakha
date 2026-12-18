import Link from "next/link";
import { Linkedin, Instagram, Github } from "lucide-react";
import MusicPlayer from "@/components/AudioPlay";
import { PixelComputer } from "@/components/retro/PixelIcons";

export default function Footer() {
  return (
    <footer className="w-full mt-12 border-t-2 border-[var(--border)] bg-[var(--footer-bg)] text-foreground shadow-[inset_0_2px_0_var(--bevel-light)]">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-20 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <h3 className="font-display text-3xl font-bold tracking-tight text-foreground flex items-center gap-2.5">
              <span
                data-win-accent="pink"
                className="w-8 h-8 border-2 border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)] inline-flex items-center justify-center shadow-[2px_2px_0_var(--bevel-deep)]"
              >
                <PixelComputer className="w-4 h-4" />
              </span>
              <span>
                Galih Rakhasiwi
                <span className="text-[var(--accent)]">.</span>
              </span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Software Engineering student focused on resilient web applications
              and clean backend database architecture.
            </p>
          </div>

          {/* Navigation Col */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="font-pixel text-[11px] text-[var(--accent)] tracking-wider">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs font-mono text-muted-foreground">
              <li>
                <a
                  href="#home"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  00 // Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  01 // About
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  02 // Skills
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  03 // Projects
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  04 // Experience
                </a>
              </li>
              <li>
                <a
                  href="#sertifikat"
                  className="hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors retro-focus"
                >
                  05 // Certificates
                </a>
              </li>
              <li className="pt-2">
                <MusicPlayer />
              </li>
            </ul>
          </div>

          {/* Location & Status Col */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="font-pixel text-[11px] text-[var(--accent)] tracking-wider">
              LOCATION &amp; STATUS
            </h4>
            <ul className="retro-inset p-3 space-y-1.5 text-xs font-mono text-foreground">
              <li>
                <span className="text-muted-foreground">LOCATION:</span> Bogor /
                Depok, Indonesia
              </li>
              <li>
                <span className="text-muted-foreground">INSTITUTION:</span> SMK
                Taruna Bhakti
              </li>
              <li>
                <span className="text-muted-foreground">STATUS:</span>{" "}
                <span className="text-[var(--accent)] font-bold">
                  OPEN_FOR_COLLAB
                </span>
              </li>
            </ul>

            <div className="flex gap-2.5 mt-1">
              <Link
                href="https://linkedin.com"
                target="_blank"
                aria-label="LinkedIn"
                className="retro-btn w-10 h-10 p-0 retro-focus"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                aria-label="Instagram"
                className="retro-btn w-10 h-10 p-0 retro-focus"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                aria-label="GitHub"
                className="retro-btn w-10 h-10 p-0 retro-focus"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="retro-inset px-3 py-2 flex flex-col sm:flex-row justify-between items-center text-[11px] font-mono text-muted-foreground gap-2">
          <span>© 2026 GALIH RAKHASIWI. ALL RIGHTS RESERVED.</span>
          <span>Agung Yuli lol</span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Linkedin, Github, Instagram, Phone, Copy, Check } from "lucide-react";
import { RetroWindow } from "@/components/retro/RetroUI";
import { PixelMail, PixelFolder } from "@/components/retro/PixelIcons";

const AnimatedContent = dynamic(() => import("@/components/AnimatedContent"), {
  ssr: false,
});

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("galihrakhasiwi@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-16 md:py-24">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Column: Direct Channels Window */}
            <RetroWindow
              accent="lavender"
              title="DIRECT_CHANNELS.DIR"
              icon={<PixelFolder className="w-3.5 h-3.5" />}
              large
              className="lg:col-span-5"
              bodyClassName="p-6 md:p-7 flex flex-col justify-between gap-7"
              statusBar={
                <>
                  <span>4 CHANNELS</span>
                  <span className="font-pixel text-[9px] text-[var(--accent)]">
                    ONLINE
                  </span>
                </>
              }
            >
              <div className="flex flex-col gap-4">
                <span
                  data-win-accent="mint"
                  className="inline-flex items-center self-start px-2.5 py-1 border-2 border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)] font-pixel text-[10px] tracking-wider shadow-[2px_2px_0_var(--bevel-deep)]"
                >
                  07 // TERMINAL CONTACT
                </span>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight leading-none">
                  Get in{" "}
                  <span className="text-[var(--accent)] underline decoration-4 decoration-[var(--accent-pink)] underline-offset-4">
                    Touch
                  </span>
                  .
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Have an enquiry, open role, or collaboration idea? Send a
                  direct dispatch or connect via verified channels below.
                </p>
              </div>

              <div className="flex flex-col gap-3.5">
                <span className="font-pixel text-[10px] text-muted-foreground tracking-wider">
                  DIRECT CHANNELS
                </span>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn justify-start px-3 py-2.5 min-h-[44px] retro-focus"
                  >
                    <Linkedin
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>LinkedIn</span>
                  </Link>
                  <Link
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn justify-start px-3 py-2.5 min-h-[44px] retro-focus"
                  >
                    <Github
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>GitHub</span>
                  </Link>
                  <Link
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn justify-start px-3 py-2.5 min-h-[44px] retro-focus"
                  >
                    <Instagram
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Instagram</span>
                  </Link>
                  <Link
                    href="tel:0882"
                    className="retro-btn justify-start px-3 py-2.5 min-h-[44px] retro-focus"
                  >
                    <Phone
                      className="w-4 h-4 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Phone</span>
                  </Link>
                </div>

                {/* Quick Copy Email Banner */}
                <div className="retro-inset p-2.5 flex items-center justify-between gap-2 font-mono text-xs mt-1">
                  <span className="text-foreground truncate">
                    galihrakhasiwi@gmail.com
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="retro-btn px-2.5 py-1 text-[11px] shrink-0 min-h-[34px] retro-focus"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </RetroWindow>

            {/* Right Column: Retro Mail Composer Window */}
            <RetroWindow
              accent="pink"
              title="COMPOSE_MAIL.EXE // FORM_DISPATCH"
              icon={<PixelMail className="w-3.5 h-3.5" />}
              large
              titleRight={
                <span className="hidden sm:inline font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                  ENCRYPTED
                </span>
              }
              className="lg:col-span-7"
              bodyClassName="flex flex-col"
            >
              {/* Classic Email Client Menu Strip */}
              <div className="px-4 py-1.5 bg-[var(--surface-chrome)] border-b-2 border-[var(--border)] flex items-center gap-4 font-mono text-[11px] text-foreground select-none">
                <span>
                  <span className="underline">F</span>ile
                </span>
                <span>
                  <span className="underline">E</span>dit
                </span>
                <span>
                  <span className="underline">M</span>essage
                </span>
                <span className="ml-auto font-pixel text-[9px] text-[var(--accent)]">
                  TO: GALIH
                </span>
              </div>

              <form
                className="p-5 sm:p-7 flex flex-col gap-4 justify-between flex-1"
                action="https://formspree.io/f/mzdralzw"
                method="POST"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="username"
                      className="font-pixel text-[10px] text-foreground tracking-wider"
                    >
                      IDENTIFIER
                    </label>
                    <input
                      id="username"
                      type="text"
                      className="retro-input w-full px-3.5 py-2.5 text-sm placeholder:text-muted-foreground/70"
                      placeholder="Your Name or Alias"
                      name="username"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="font-pixel text-[10px] text-foreground tracking-wider"
                    >
                      RETURN_ADDRESS
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="retro-input w-full px-3.5 py-2.5 text-sm placeholder:text-muted-foreground/70"
                      placeholder="name@domain.com"
                      name="email"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="message"
                      className="font-pixel text-[10px] text-foreground tracking-wider"
                    >
                      TRANSMISSION_BODY
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      className="retro-input w-full px-3.5 py-2.5 h-[130px] text-sm resize-none placeholder:text-muted-foreground/70"
                      placeholder="Write your transmission details..."
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="retro-btn retro-btn-primary w-full justify-between px-5 py-3.5 text-xs uppercase tracking-wider min-h-[48px] mt-2 retro-focus"
                >
                  <span>Dispatch Message</span>
                  <span>[SEND] →</span>
                </button>
              </form>
            </RetroWindow>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

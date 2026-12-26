"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  RetroSectionHeader,
  RetroWindow,
} from "@/components/retro/RetroUI";
import { PixelDoc } from "@/components/retro/PixelIcons";

const certAccents = ["yellow", "pink", "cyan", "lavender", "mint", "peach"];

const sertifikat = [
  {
    img: "/images/certificates/Webdev.jpeg",
    nama: "Paticipants of National IT Competition",
    org: "Universitas Harkat Negeri",
    tahun: 2025,
    id: 1,
    badge: "COMPETITION",
  },
  {
    img: "/images/certificates/AOE.png",
    nama: "Paticipants of Arena Of English Speech Competition",
    org: "Politeknik Negeri Jakarta",
    tahun: 2025,
    id: 2,
    badge: "COMMUNICATION",
  },
  {
    img: "/images/certificates/SQL.jpg",
    nama: "Belajar Dasar Structured Query Language (SQL)",
    org: "Dicoding Indonesia",
    tahun: 2025,
    id: 3,
    badge: "DATABASE",
  },
  {
    img: "/images/certificates/AI.jpg",
    nama: "Belajar Dasar AI",
    org: "Dicoding Indonesia",
    tahun: 2025,
    id: 4,
    badge: "AI / ML",
  },
  {
    img: "/images/certificates/DS.jpg",
    nama: "Belajar Dasar Data Science",
    org: "Dicoding Indonesia",
    tahun: 2025,
    id: 5,
    badge: "DATA SCIENCE",
  },
  {
    img: "/images/certificates/Flutter.jpg",
    nama: "Belajar Membuat Aplikasi Flutter untuk Pemula",
    org: "Dicoding Indonesia",
    tahun: 2025,
    id: 6,
    badge: "MOBILE DEV",
  },
];

export default function CertificatesSection() {
  return (
    <section id="sertifikat" className="py-16 md:py-24">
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
        <div className="px-5 sm:px-6 md:px-16 lg:px-20 max-w-7xl mx-auto flex flex-col gap-10">
          <RetroSectionHeader
            eyebrow="06 // CREDENTIALS"
            title="My"
            highlight="Certificates"
            description="Verified training, technical qualifications, and achievement records."
            accent="yellow"
          />

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sertifikat.map((sertif, index) => {
              const accent = certAccents[index % certAccents.length];
              return (
                <RetroWindow
                  key={sertif.id}
                  accent={accent}
                  title={`CERT_0${sertif.id}.DOC`}
                  icon={<PixelDoc className="w-3.5 h-3.5" />}
                  compactTitle
                  showMinMax={false}
                  titleRight={
                    <span className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                      {sertif.tahun}
                    </span>
                  }
                  bodyClassName="p-5 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                      {sertif.org}
                    </span>
                    <h3 className="font-display text-xl font-bold text-foreground tracking-tight leading-snug">
                      {sertif.nama}
                    </h3>
                  </div>

                  <div className="pt-3.5 border-t-2 border-dashed border-[var(--border-soft)] flex items-center justify-between gap-2">
                    <span className="retro-tag px-2 py-0.5 text-[10px] font-medium">
                      {sertif.badge}
                    </span>

                    <Popover>
                      <PopoverTrigger asChild>
                        <button
                          className="retro-btn px-2.5 py-1.5 text-[11px] min-h-[36px] retro-focus"
                          type="button"
                        >
                          <span>View</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </PopoverTrigger>

                      <PopoverContent
                        side="top"
                        align="center"
                        collisionPadding={16}
                        className="w-auto max-w-[92vw] p-0 bg-transparent border-0 shadow-none outline-none z-50"
                      >
                        <RetroWindow
                          accent={accent}
                          title={`PREVIEW: CERT_0${sertif.id}.DOC`}
                          icon={<PixelDoc className="w-3.5 h-3.5" />}
                          large
                          showMinMax={false}
                          bodyClassName="p-3 bg-[var(--surface-sunken)]"
                          statusBar={
                            <>
                              <span className="font-semibold text-foreground truncate max-w-[260px]">
                                {sertif.nama}
                              </span>
                              <span className="text-[var(--accent)] font-bold">
                                {sertif.org}
                              </span>
                            </>
                          }
                        >
                          <Image
                            src={sertif.img}
                            alt={sertif.nama}
                            width={877}
                            height={621}
                            sizes="(max-width: 768px) 82vw, 46vw"
                            className="max-w-[82vw] md:max-w-[46vw] max-h-[55vh] w-auto h-auto object-contain border-2 border-[var(--border)] bg-[var(--card)]"
                          />
                        </RetroWindow>
                      </PopoverContent>
                    </Popover>
                  </div>
                </RetroWindow>
              );
            })}
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { RetroSectionHeader, RetroTitleBar } from "@/components/retro/RetroUI";
import { PixelBrowser } from "@/components/retro/PixelIcons";
import DepthText from "@/components/DepthText";
import CountUp from "@/components/CountUp";
import OtherProjectsDialog from "@/components/projects/OtherProjectsDialog";
import { otherProjectsData } from "@/components/projects/otherProjectsData";

const AnimatedContent = dynamic(() => import("@/components/AnimatedContent"), {
  ssr: false,
});

const projectsData = [
  {
    id: 1,
    title: "SnipSnip (Web Snippet)",
    description:
      "Sebuah web yang berfungsi untuk menyimpan dan berbagi snippet kode. Di website ini anda dapat menyimpan rangkaian kode yang anda buat dan membagikannya kepada orang lain.",
    image: "/images/snipsnip.png",
    link: "https://snipsnip-three.vercel.app/",
    tags: ["Next.Js", "Express.Js", "Prisma"],
    type: "LIVE WEB APP",
    role: "Full-Stack System",
    accent: "mint",
    file: "snipsnip.app",
  },
  {
    id: 2,
    title: "Cashbhak ( Web Kasir Online )",
    description:
      "Sebuah Web yang berfungsi sebagai kasir, Web ini bisa menyimpan dan mendata produk yang anda jual. Selain itu akan ada analisis penjualan seperti grafik, piechart bahkan history penjualan.",
    image: "/images/cashbhak.png",
    link: "https://github.com/RezaAdityaRamadhan26/CashBhak",
    tags: ["Next.Js", "MySql2", "NextAuth"],
    type: "GITHUB REPOSITORY",
    role: "POS & Analytics",
    accent: "cyan",
    file: "cashbhak.repo",
  },
  {
    id: 3,
    title: "Web Laporan Masyarakat",
    description:
      "Sebuah web yang berfungsi untuk menampung laporan masyarakat. Web ini memiliki admin yang bakal mengatur jalan kerja laporan masyarakat. Selain itu web ini memilki fitur komen untuk diskusi.",
    image: "/images/komune.png",
    link: "https://github.com/galihpikun/komune-fe",
    tags: ["Next.Js", "Express.Js", "MySql2"],
    type: "GITHUB REPOSITORY",
    role: "Civic Reporting Platform",
    accent: "lavender",
    file: "komune.repo",
  },
  {
    id: 4,
    title: "Food Rescue",
    description:
      "Sebuah web yang berfungsi sebagai sarana penjual untuk menjual makanan yang sudah tidak layak jual, tetapi masih layak konsumsi. Web ini memiliki fitur untuk menampilkan produk yang dijual, dan juga fitur untuk menambahkan produk baru.",
    image: "/images/food-rescue.png",
    link: "https://github.com/RezaAdityaRamadhan26/food-rescue-fe",
    tags: ["Next.Js", "Express.Js", "Prisma"],
    type: "GITHUB REPOSITORY",
    role: "Food Redistribution",
    accent: "peach",
    file: "food-rescue.repo",
  },
  {
    id: 5,
    title: "Web Perpustakaan Sims",
    description:
      "Web Peminjaman buku sederhana menggunakan React untuk frontend dan menggunakan MySQL Sebagai Database. Fitur termasuk autentikasi pengguna, manajemen koleksi buku, dan sistem peminjaman.",
    image: "/images/perpus.png",
    link: "https://github.com/galihpikun/Projek-AAS-Kelas-11-Perpustakaan-Sekolah",
    tags: ["Next.Js", "MySql2", "NextAuth"],
    type: "GITHUB REPOSITORY",
    role: "Library Management",
    accent: "yellow",
    file: "perpus-sims.repo",
  },
];

export default function ProjectsSection() {
  const featuredProjects = projectsData.slice(0, 5);
  const totalProjects = projectsData.length + otherProjectsData.length;

  return (
    <section id="projects" className="py-16 md:py-24">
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
            eyebrow="04 // SELECTED WORKS"
            accent="pink"
            titleContent={
              <span className="flex flex-wrap items-baseline gap-x-3 gap-y-2 py-1">
                <DepthText
                  text="Featured"
                  layers={10}
                  depth={1.2}
                  faceColor="var(--foreground)"
                  depthColor="var(--accent-lavender)"
                  tilt={4}
                  autoOrbit={false}
                  pointerTracking={true}
                  shadow={false}
                  fontSize="clamp(2.25rem, 5vw, 3.1rem)"
                  fontWeight={700}
                  className="font-display"
                />
                <DepthText
                  text="Projects"
                  layers={10}
                  depth={1.2}
                  faceColor="var(--accent)"
                  depthColor="var(--accent-cyan)"
                  tilt={4}
                  autoOrbit={false}
                  pointerTracking={true}
                  shadow={false}
                  fontSize="clamp(2.25rem, 5vw, 3.1rem)"
                  fontWeight={700}
                  className="font-display"
                />
              </span>
            }
            rightSlot={
              <div
                className="retro-window self-start sm:self-end flex items-center gap-3.5 px-3.5 py-2.5 shrink-0"
                data-win-accent="mint"
              >
                <span className="font-pixel text-[10px] tracking-wider text-muted-foreground uppercase whitespace-nowrap">
                  TOTAL PROJECTS
                </span>
                <span className="retro-inset px-2.5 py-1 flex items-center justify-center min-w-[3.25rem]">
                  <CountUp
                    from={0}
                    to={totalProjects}
                    duration={1.4}
                    mode="roll"
                    easing="expo"
                    prefix={totalProjects < 10 ? "0" : ""}
                    trigger="view"
                    className="font-pixel text-2xl sm:text-3xl font-bold leading-none text-[var(--accent)]"
                  />
                </span>
              </div>
            }
          />

          <div className="flex flex-col gap-8">
            {/* HERO / FEATURED PROJECT 01 (SnipSnip) */}
            {featuredProjects.slice(0, 1).map((project) => (
              <Link
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                data-win-accent={project.accent}
                className="group retro-window retro-window-lg retro-card-link w-full overflow-hidden flex flex-col"
              >
                <RetroTitleBar
                  title={`01 // ${project.file} [FEATURED]`}
                  icon={<PixelBrowser className="w-3.5 h-3.5" />}
                  right={
                    <span className="hidden sm:inline font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                      LIVE
                    </span>
                  }
                />

                {/* Mini Browser Address Bar */}
                <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface-chrome)] border-b-2 border-[var(--border)] font-mono text-[11px] min-w-0">
                  <span className="font-pixel text-[9px] text-muted-foreground shrink-0">
                    URL
                  </span>
                  <div className="flex-1 min-w-0 flex items-center gap-2 px-2.5 py-1 bg-[var(--address-bg)] border-2 border-[var(--border)] text-foreground truncate">
                    <Globe
                      className="w-3 h-3 text-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{project.link}</span>
                  </div>
                </div>

                {/* Split Showcase Body */}
                <div className="flex flex-col lg:flex-row items-stretch">
                  <div className="lg:w-3/5 p-3 bg-[var(--surface-sunken)] lg:border-r-2 lg:border-[var(--border)]">
                    <div className="relative h-full min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] border-2 border-[var(--border)] overflow-hidden bg-[var(--ink)]">
                      <img
                        src={project.image}
                        alt={project.title}
                        width="800"
                        height="500"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  <div className="lg:w-2/5 p-5 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-pixel text-[10px] text-[var(--accent)] tracking-wider">
                          FEATURED // 01
                        </span>
                        <span className="retro-tag px-2 py-0.5 text-[10px] font-semibold">
                          {project.role}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-4 border-t-2 border-dashed border-[var(--border-soft)] pt-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="retro-tag px-2.5 py-1 text-[11px] font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="retro-btn retro-btn-primary self-start px-4 py-2 text-xs">
                        <span>Launch Application</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {/* SECONDARY PROJECTS GRID (2x2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {featuredProjects.slice(1).map((project, idx) => (
                <Link
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-win-accent={project.accent}
                  className="group retro-window retro-card-link overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <RetroTitleBar
                      title={`0${idx + 2} // ${project.file}`}
                      icon={<PixelBrowser className="w-3.5 h-3.5" />}
                      compact
                      right={
                        <span className="inline-flex items-center gap-1 font-pixel text-[8px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--card)] text-foreground">
                          <Github className="w-2.5 h-2.5" aria-hidden="true" />
                          REPO
                        </span>
                      }
                    />

                    {/* Mini Address Bar */}
                    <div className="flex items-center gap-2 px-2.5 py-1.5 bg-[var(--surface-chrome)] border-b-2 border-[var(--border)] font-mono text-[10px] min-w-0">
                      <div className="flex-1 min-w-0 px-2 py-0.5 bg-[var(--address-bg)] border border-[var(--border)] text-muted-foreground truncate">
                        {project.link.replace("https://", "")}
                      </div>
                    </div>

                    {/* Screenshot */}
                    <div className="p-2.5 bg-[var(--surface-sunken)] border-b-2 border-[var(--border)]">
                      <div className="relative w-full aspect-[16/10] overflow-hidden border-2 border-[var(--border)] bg-[var(--ink)]">
                        <img
                          src={project.image}
                          alt={project.title}
                          width="640"
                          height="400"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 flex flex-col justify-between flex-grow gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center gap-2 font-mono text-[11px]">
                        <span className="text-muted-foreground font-medium">
                          {project.type}
                        </span>
                        <span className="text-[var(--accent)] font-bold">
                          {project.role}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-foreground tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[var(--border-soft)] pt-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="retro-tag px-2 py-0.5 text-[10px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="retro-btn px-3 py-1.5 text-[11px] shrink-0">
                        <span>View Code</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Other Projects Archive Trigger */}
            <div className="flex justify-center pt-2">
              <OtherProjectsDialog projects={otherProjectsData} />
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

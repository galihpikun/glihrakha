"use client";

import LogoLoop from "./LogoLoop";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiExpo,
  SiExpress,
} from "react-icons/si";
import { FaGolang } from "react-icons/fa6";
import { CiDatabase } from "react-icons/ci";
import { BsGithub } from "react-icons/bs";

const techLogos = [
  { node: <SiReact />, title: "React" },
  { node: <SiNextdotjs />, title: "Next.js" },
  { node: <SiTypescript />, title: "TypeScript" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <CiDatabase />, title: "Database" },
  { node: <SiExpo />, title: "Expo" },
  { node: <FaGolang />, title: "Golang" },
  { node: <BsGithub />, title: "Github" },
  { node: <SiExpress />, title: "Express" },
];

export default function Loop() {
  return (
    <div className="relative py-3 overflow-hidden w-full bg-[var(--marquee-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-2 flex items-center justify-between gap-2">
        <span className="font-pixel text-[10px] tracking-wider text-foreground">
          TOOLING &amp; TECHNOLOGIES
        </span>
        <span className="font-mono text-[11px] font-semibold text-[var(--accent)] hidden sm:inline">
          Continuous Integration / 2026
        </span>
      </div>
      <div className="relative h-[82px] flex items-center overflow-hidden text-foreground">
        <LogoLoop
          logos={techLogos}
          speed={60}
          direction="left"
          logoHeight={40}
          gap={54}
          hoverSpeed={15}
          scaleOnHover
          fadeOut
          fadeOutColor="var(--logoloop-fade)"
          ariaLabel="Technologies and developer tools"
        />
      </div>
    </div>
  );
}

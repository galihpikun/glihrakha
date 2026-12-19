"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import ExperienceGallery from "@/components/experience/ExperienceGallery";
import ExperienceDetails from "@/components/experience/ExperienceDetails";
import { experiencesData } from "@/components/experience/experiencesData";
import { RetroSectionHeader } from "@/components/retro/RetroUI";
import Shuffle from "@/components/Shuffle";

const AnimatedContent = dynamic(() => import("@/components/AnimatedContent"), {
  ssr: false,
});

const tabTriggerClass =
  "flex-1 py-2.5 px-3 sm:px-4 font-pixel text-[10px] sm:text-[11px] tracking-wide whitespace-nowrap rounded-t-[2px] rounded-b-none border-2 border-[var(--border)] border-b-2 transition-colors cursor-pointer min-h-[44px] bg-[var(--surface-chrome)] text-muted-foreground hover:text-foreground hover:bg-[var(--secondary)] shadow-[inset_1px_1px_0_var(--bevel-light)] data-[state=active]:bg-[var(--card)] data-[state=active]:text-foreground data-[state=active]:border-b-[var(--card)] data-[state=active]:shadow-[inset_2px_2px_0_var(--bevel-light)] data-[state=active]:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[-4px]";

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState(experiencesData[0].id);

  const activeExperience =
    experiencesData.find((exp) => exp.id === activeTab) || experiencesData[0];

  return (
    <section id="experience" className="py-16 md:py-24 overflow-hidden">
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
            eyebrow="05 // CAREER LOG"
            titleContent={
              <span className="flex flex-wrap items-baseline gap-x-2.5">
                <Shuffle
                  text="Work"
                  tag="span"
                  textAlign="left"
                  duration={0.35}
                  shuffleTimes={1}
                  stagger={0.03}
                  threshold={0.05}
                  rootMargin="0px"
                  triggerOnce={true}
                  respectReducedMotion={true}
                  triggerOnHover={true}
                  className="font-display font-bold tracking-tight text-foreground"
                  style={{
                    textTransform: "none",
                    fontSize: "inherit",
                    lineHeight: "inherit",
                  }}
                />
                <span className="text-[var(--accent)] underline decoration-4 decoration-[var(--accent-pink)] underline-offset-4">
                  <Shuffle
                    text="Experience"
                    tag="span"
                    textAlign="left"
                    duration={0.38}
                    shuffleTimes={1}
                    stagger={0.035}
                    threshold={0.05}
                    rootMargin="0px"
                    triggerOnce={true}
                    respectReducedMotion={true}
                    triggerOnHover={true}
                    className="font-display font-bold tracking-tight text-[var(--accent)]"
                    style={{
                      textTransform: "none",
                      fontSize: "inherit",
                      lineHeight: "inherit",
                    }}
                  />
                </span>
              </span>
            }
            description="Professional milestones and hands-on engineering roles."
            accent="peach"
          />

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full flex flex-col gap-6 lg:gap-8"
          >
            {/* Mobile Folder Tabs */}
            <div className="flex lg:hidden overflow-x-auto no-scrollbar w-full pt-1">
              <TabsList className="bg-transparent p-0 h-auto rounded-none flex gap-1.5 w-full min-w-fit">
                {experiencesData.map((exp) => (
                  <TabsTrigger
                    key={exp.id}
                    value={exp.id}
                    className={tabTriggerClass}
                  >
                    {exp.company}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Split Showcase Grid (~50% Left / ~50% Right on Desktop) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
              {/* Left Side: Company Visual Showcase (50%) */}
              <div className="lg:col-span-6 w-full">
                <ExperienceGallery
                  key={activeExperience.id}
                  company={activeExperience.company}
                  role={activeExperience.role}
                  badge={activeExperience.badge}
                  images={activeExperience.images}
                />
              </div>

              {/* Right Side: Desktop Folder Tabs + Experience Information (50%) */}
              <div className="lg:col-span-6 w-full flex flex-col">
                <div className="hidden lg:flex w-full z-10 px-1">
                  <TabsList className="bg-transparent p-0 h-auto rounded-none flex gap-1.5 w-full">
                    {experiencesData.map((exp) => (
                      <TabsTrigger
                        key={exp.id}
                        value={exp.id}
                        className={tabTriggerClass}
                      >
                        {exp.company}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {experiencesData.map((exp) => (
                  <TabsContent
                    key={exp.id}
                    value={exp.id}
                    className="mt-0 focus-visible:outline-none"
                  >
                    <ExperienceDetails experience={exp} />
                  </TabsContent>
                ))}
              </div>
            </div>
          </Tabs>
        </div>
      </AnimatedContent>
    </section>
  );
}

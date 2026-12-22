"use client";

import { useCallback, useState } from "react";
import type { PortfolioData } from "@/types/portfolio";
import { useKeyboardShortcut } from "@/hooks/useKeyboardShortcut";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { EducationAwards } from "@/components/sections/EducationAwards";
import { CommandPalette } from "@/components/ui/CommandPalette";

export function PortfolioClient({ data }: { data: PortfolioData }) {
  const [cmdOpen, setCmdOpen] = useState(false);

  const openPalette = useCallback(() => setCmdOpen(true), []);
  const closePalette = useCallback(() => setCmdOpen(false), []);

  useKeyboardShortcut(openPalette, closePalette);

  return (
    <>
      <Topbar
        name={data.profile.name}
        onOpenCommandPalette={openPalette}
      />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Hero profile={data.profile} />
        <Experience items={data.experience} />
        <Projects items={data.projects} />
        <Skills groups={data.skills} />
        <EducationAwards
          education={data.education}
          awards={data.awards}
        />
      </main>
      <Footer name={data.profile.name} />
      <CommandPalette open={cmdOpen} onClose={closePalette} />
    </>
  );
}

"use client";

import { useState } from "react";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectAccordion } from "@/components/ui/ProjectAccordion";

export function Projects({ items }: { items: ProjectItem[] }) {
  const categories = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [openName, setOpenName] = useState<string | null>(items[0]?.name ?? null);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="mb-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight">Projects</h2>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                const first = cat === "All" ? items[0] : items.find((p) => p.category === cat);
                setOpenName(first?.name ?? null);
              }}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                cat === activeCategory
                  ? "border-notion-text bg-notion-text text-white"
                  : "border-notion-border bg-white text-notion-text hover:bg-notion-subtle"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {filtered.map((project) => (
          <ProjectAccordion
            key={project.name}
            project={project}
            isOpen={openName === project.name}
            onToggle={() =>
              setOpenName((prev) => (prev === project.name ? null : project.name))
            }
          />
        ))}
      </div>
    </section>
  );
}

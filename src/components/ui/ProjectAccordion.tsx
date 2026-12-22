"use client";

import type { ProjectItem } from "@/types/portfolio";
import { Tag } from "./Tag";

interface ProjectAccordionProps {
  project: ProjectItem;
  isOpen: boolean;
  onToggle: () => void;
}

export function ProjectAccordion({
  project,
  isOpen,
  onToggle,
}: ProjectAccordionProps) {
  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-notion-border bg-notion-bg">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-notion-text transition hover:bg-notion-subtle"
      >
        <span className="min-w-0 flex-1 break-words">{project.name}</span>
        <span className="shrink-0 text-xs font-medium text-notion-muted">
          {project.year}
        </span>
      </button>
      {isOpen && (
        <div className="border-t border-notion-border px-4 pb-4 pt-3">
          <p className="break-words text-sm text-notion-text">
            {project.summary}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Tag key={tech} label={tech} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

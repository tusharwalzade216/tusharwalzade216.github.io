import type { ExperienceItem } from "@/types/portfolio";

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section id="experience" className="mb-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight">Experience</h2>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="min-w-0 max-w-full rounded-xl border border-notion-border bg-notion-bg p-4"
          >
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-base font-semibold">
                  {item.role}
                </h3>
                <p className="break-words text-sm text-notion-muted">
                  {item.company}
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-notion-border bg-notion-subtle px-2 py-0.5 text-xs text-notion-muted">
                {item.period}
              </span>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-notion-text">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="break-words">
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

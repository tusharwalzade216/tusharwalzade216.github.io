import type { EducationItem } from "@/types/portfolio";

interface EducationAwardsProps {
  education: EducationItem[];
  awards: string[];
}

export function EducationAwards({ education, awards }: EducationAwardsProps) {
  return (
    <section id="education" className="mb-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight">
        Education &amp; Awards
      </h2>
      <div className="flex flex-col gap-3">
        {education.map((item) => (
          <article
            key={item.institution}
            className="min-w-0 max-w-full rounded-xl border border-notion-border bg-notion-bg p-4"
          >
            <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-base font-semibold">
                  {item.institution}
                </h3>
                <p className="text-sm text-notion-muted">{item.degree}</p>
              </div>
              <span className="shrink-0 rounded-md border border-notion-border bg-notion-subtle px-2 py-0.5 text-xs text-notion-muted">
                {item.period}
              </span>
            </div>
            <p className="text-sm text-notion-text">{item.details}</p>
          </article>
        ))}

        <div className="rounded-xl border border-notion-border bg-notion-subtle p-4">
          <h3 className="mb-2 text-sm font-semibold">Awards</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-notion-text">
            {awards.map((award) => (
              <li key={award} className="break-words">
                {award}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

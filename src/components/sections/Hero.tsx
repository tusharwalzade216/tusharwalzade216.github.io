import type { Profile } from "@/types/portfolio";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="hero"
      className="mb-10 border-b border-notion-border pb-6 pt-2"
    >
      <h1 className="break-words text-3xl font-bold tracking-tight sm:text-4xl">
        {profile.name}
      </h1>
      <p className="mt-1.5 break-words text-sm font-medium text-notion-muted">
        {profile.title} · {profile.location}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <a
          href={`mailto:${profile.email}`}
          className="break-all text-notion-accent hover:underline"
        >
          {profile.email}
        </a>
        <span className="text-notion-muted">{profile.phone}</span>
        {profile.socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-notion-accent hover:underline"
          >
            {s.label}
          </a>
        ))}
        <a
          href="/resume.pdf"
          download="Tushar_Walzade_Sr_Software_Engineer_React_TS_AI_10+.pdf"
          className="inline-flex items-center gap-1.5 rounded-lg border border-notion-text bg-notion-text px-3 py-1 text-xs font-medium text-white transition hover:opacity-90"
        >
          Download Resume (PDF)
        </a>
      </div>

      <div className="mt-5 rounded-xl border border-notion-border bg-notion-subtle p-4 text-sm leading-relaxed text-notion-text">
        {profile.summary}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {profile.highlights.map((h) => (
          <div
            key={h.label}
            className="min-w-0 rounded-lg border border-notion-border bg-notion-subtle px-3 py-2.5"
          >
            <div className="text-lg font-extrabold text-notion-text">
              {h.value}
            </div>
            <div className="text-xs text-notion-muted">{h.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

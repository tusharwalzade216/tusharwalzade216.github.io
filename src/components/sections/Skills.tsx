import { Tag } from "@/components/ui/Tag";

export function Skills({ groups }: { groups: Record<string, string[]> }) {
  return (
    <section id="skills" className="mb-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight">Skills</h2>
      <div className="flex flex-col gap-3">
        {Object.entries(groups).map(([group, list]) => (
          <div
            key={group}
            className="min-w-0 max-w-full rounded-xl border border-notion-border bg-notion-bg p-4"
          >
            <h3 className="mb-2.5 text-sm font-semibold text-notion-text">
              {group}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {list.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

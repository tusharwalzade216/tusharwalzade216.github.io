"use client";

interface TopbarProps {
  name: string;
  onOpenCommandPalette: () => void;
}

export function Topbar({ name, onOpenCommandPalette }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-notion-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2.5">
        <a
          href="#hero"
          className="min-w-0 break-words text-sm font-bold text-notion-text"
        >
          📄 {name}
        </a>
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-notion-border bg-notion-subtle px-3 py-1.5 text-xs font-medium text-notion-text transition hover:bg-neutral-200/60"
        >
          <span>Quick Jump</span>
          <kbd className="rounded border border-notion-border bg-white px-1 py-0.5 text-[10px]">
            ⌘K
          </kbd>
        </button>
      </div>
    </header>
  );
}

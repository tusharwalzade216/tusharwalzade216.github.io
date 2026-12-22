"use client";

import { useEffect, useRef, useState } from "react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "About / Summary", href: "#hero" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education & Awards", href: "#education" },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  const matches = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/45 px-4 pt-[14vh]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick Jump"
        className="w-full max-w-md overflow-hidden rounded-xl border border-notion-border bg-notion-bg shadow-2xl"
      >
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to section..."
          className="w-full border-b border-notion-border px-4 py-3.5 text-sm outline-none"
        />
        <ul className="max-h-64 overflow-y-auto p-2">
          {matches.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-2 text-sm text-notion-text transition hover:bg-notion-subtle"
              >
                {item.label}
              </a>
            </li>
          ))}
          {matches.length === 0 && (
            <li className="px-3 py-2 text-sm text-notion-muted">
              No matching sections.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

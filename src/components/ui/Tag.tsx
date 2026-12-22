interface TagProps {
  label: string;
}

export function Tag({ label }: TagProps) {
  return (
    <span className="inline-flex max-w-full items-center break-words rounded-md border border-notion-border bg-notion-subtle px-2 py-0.5 text-xs font-medium text-notion-text">
      {label}
    </span>
  );
}

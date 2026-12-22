export function Footer({ name }: { name: string }) {
  return (
    <footer className="px-4 py-10 text-center text-xs text-notion-muted">
      &copy; {new Date().getFullYear()} {name}
    </footer>
  );
}

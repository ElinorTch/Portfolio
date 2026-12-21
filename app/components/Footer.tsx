const date = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-border border-t py-8">
      <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-8">
        <span className="text-muted font-mono text-xs">
          © {date} Elinor Tchamo
        </span>
        <span className="text-muted font-mono text-xs">Fait avec Next.js &amp; Tailwind CSS</span>
      </div>
    </footer>
  );
}

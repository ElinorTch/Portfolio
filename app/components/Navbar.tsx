"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { num: "01", label: "Qui suis-je", href: "#apropos", numClass: "text-accent" },
  { num: "02", label: "Outils", href: "#outils", numClass: "text-blue" },
  { num: "03", label: "Réalisations", href: "#realisations", numClass: "text-purple" },
  { num: "04", label: "Parcours", href: "#experiences", numClass: "text-orange" },
  { num: "05", label: "Contact", href: "#contact", numClass: "text-yellow" },
];

export default function Navbar() {
  return (
    <header className="border-border bg-background/85 sticky top-0 z-10 border-b backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-8 py-4.5"
      >
        <Link href="#accueil" className="no-underline">
          <span className="flex items-baseline gap-0.5">
            <span className="text-foreground font-sans text-xl font-extralight tracking-[0.15em] uppercase">
              Elinor
            </span>
            <span className="text-accent font-mono text-xl font-bold">T</span>
            <span className="text-orange font-mono text-xl font-bold">.</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-6.5 text-sm">
          {navLinks.map(({ num, label, href, numClass }) => (
            <Link
              key={href}
              href={href}
              className="text-muted hover:text-foreground no-underline transition-colors"
            >
              <span className={`font-mono text-xs ${numClass}`}>{num} </span>
              {label}
            </Link>
          ))}

          <a
            href="/cv.pdf"
            download
            className="bg-foreground text-background inline-flex min-h-11 items-center rounded-full px-4.5 py-2.5 text-sm font-semibold no-underline"
          >
            Mon CV
          </a>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

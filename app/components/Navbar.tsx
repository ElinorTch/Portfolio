"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { num: "01", label: "À propos",     href: "#apropos",      numClass: "text-accent"  },
  { num: "02", label: "Outils",       href: "#outils",       numClass: "text-blue"    },
  { num: "03", label: "Expériences",  href: "#experiences",  numClass: "text-purple"  },
  { num: "04", label: "Réalisations", href: "#realisations", numClass: "text-orange"  },
  { num: "05", label: "Contact",      href: "#contact",      numClass: "text-yellow"  },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-8 py-4.5"
      >
        <Link
          href="#accueil"
          className="font-mono text-lg font-medium text-foreground no-underline"
        >
          ET<span className="text-accent">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-6.5 text-[15px]">
          {navLinks.map(({ num, label, href, numClass }) => (
            <Link
              key={href}
              href={href}
              className="text-muted no-underline transition-colors hover:text-foreground"
            >
              <span className={`font-mono text-xs ${numClass}`}>{num} </span>
              {label}
            </Link>
          ))}

          <Link
            href="#cv"
            className="inline-flex min-h-11 items-center rounded-full bg-foreground px-4.5 py-2.5 text-sm font-semibold text-background no-underline"
          >
            Mon CV
          </Link>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

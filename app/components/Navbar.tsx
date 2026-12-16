"use client";

import Link from "next/link";

const navLinks = [
  { num: "01", label: "À propos", href: "#apropos", color: "#C6F36D" },
  { num: "02", label: "Outils", href: "#outils", color: "#6CC8FF" },
  { num: "03", label: "Expériences", href: "#experiences", color: "#B69CFF" },
  { num: "04", label: "Réalisations", href: "#realisations", color: "#FF9472" },
  { num: "05", label: "Contact", href: "#contact", color: "#FFD166" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-[#1E2127] bg-[rgba(13,14,17,0.85)] backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-4 px-8 py-4.5"
      >
        <Link
          href="#accueil"
          className="font-mono text-lg font-medium text-[#ECEDEF] no-underline"
        >
          ET<span style={{ color: "#C6F36D" }}>.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-6.5 text-[15px]">
          {navLinks.map(({ num, label, href, color }) => (
            <Link
              key={href}
              href={href}
              className="text-[#A3A9B3] no-underline transition-colors hover:text-[#ECEDEF]"
            >
              <span className="font-mono text-xs" style={{ color }}>
                {num}{" "}
              </span>
              {label}
            </Link>
          ))}

          <Link
            href="#cv"
            className="inline-flex min-h-11 items-center rounded-full bg-[#ECEDEF] px-4.5 py-2.5 text-sm font-semibold text-[#0D0E11] no-underline"
          >
            Mon CV
          </Link>
        </div>
      </nav>
    </header>
  );
}

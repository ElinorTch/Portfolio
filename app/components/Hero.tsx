import { ArrowRight, Receive } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/ElinorTch" },
  { label: "GitLab", href: "https://gitlab.com/ElinorTch" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/elinor-tchamo" },
  { label: "LeetCode", href: "#leetcode" },
];

export default function Hero() {
  return (
    <section id="accueil" className="flex flex-wrap items-center gap-16 py-24 pb-26">
      {/* Left column */}
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-(--color-accent-border) bg-(--color-accent-bg) px-3.5 py-2 font-mono text-xs text-foreground">
          <span className="size-2 rounded-full bg-accent" />
          Ingénieur logiciel chez Société Générale
        </div>

        {/* Heading */}
        <h1 className="m-0 text-[clamp(3.5rem,8vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.03em]">
          Elinor
          <br />
          <span className="text-accent">Tchamo</span>
          <span className="text-orange">.</span>
        </h1>

        {/* Subtitle */}
        <p className="font-mono text-base text-blue">
          {"// ingénieur en génie logiciel · full stack"}
        </p>

        {/* Bio */}
        <p className="max-w-130 text-lg text-secondary">
          J&apos;aime transformer les problèmes en solutions.{" "}
          <strong className="font-semibold text-foreground">
            Concevoir, coder, déployer : chaque étape est un défi renouvelé.
          </strong>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="#realisations"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-(--color-accent-border) bg-(--color-accent-bg) px-6 py-3.5 text-sm font-semibold text-accent no-underline transition-colors hover:bg-(--color-accent-bg-md)"
          >
            Voir mes réalisations
            <ArrowRight size={16} color="currentColor" aria-hidden="true" />
          </Link>
          <Link
            href="#cv"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-hover px-6 py-3.5 text-sm font-medium text-foreground no-underline transition-colors hover:border-muted"
          >
            <Receive size={16} color="currentColor" aria-hidden="true" />
            Télécharger mon CV
          </Link>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap gap-6 pt-1 font-mono text-xs">
          {socialLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-muted no-underline transition-colors hover:text-foreground"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Right column — Avatar */}
      <div className="flex min-w-0 flex-[1_1_460px] justify-center">
        <div className="relative w-full max-w-120">
          {/* Decorative shapes */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 size-full rounded-[1.75rem] bg-accent/10"
          />
          <div
            aria-hidden="true"
            className="absolute -left-7 -top-7 size-24 rounded-full bg-accent/20"
          />
          <div
            aria-hidden="true"
            className="absolute -right-3.5 top-2/5 size-7 rotate-[18deg] rounded-lg bg-blue/30"
          />

          {/* Gradient border card */}
          <div className="relative rotate-1 rounded-[1.75rem] bg-gradient-to-br from-accent/50 via-blue/30 to-purple/40 p-0.5">
            <div className="overflow-hidden rounded-[1.65rem]">
              <Image
                src="/avatar.png"
                alt="Portrait d'Elinor Tchamo"
                width={480}
                height={480}
                className="block w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

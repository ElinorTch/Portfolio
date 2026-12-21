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
        <div className="text-foreground inline-flex items-center gap-2.5 self-start rounded-full border border-(--color-accent-border) bg-(--color-accent-bg) px-3.5 py-2 font-mono text-xs">
          <span className="bg-accent size-2 rounded-full" />
          Ingénieur logiciel chez Société Générale
        </div>

        {/* Heading */}
        <h1 className="m-0 text-[clamp(3.5rem,8vw,5.75rem)] leading-[0.95] font-bold tracking-[-0.03em]">
          Elinor
          <br />
          <span className="text-accent">Tchamo</span>
          <span className="text-orange">.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-blue font-mono text-base">
          {"// ingénieur en génie logiciel · full stack · devops"}
        </p>

        {/* Bio */}
        <p className="text-secondary max-w-130 text-lg">
          {"Chez "}
          <strong className="text-foreground font-semibold">Société Générale</strong>
          {", je travaille sur les applications d’entrée en relation client. En parallèle, je travaille également sur "}
          <strong className="text-foreground font-semibold">Flexyri</strong>
          {", une application de gestion de bureaux flex office, et "}
          <strong className="text-foreground font-semibold">Colifast</strong>
          {", une app mobile de livraison de colis."}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="#realisations"
            className="text-accent inline-flex min-h-12 items-center gap-2 rounded-full border border-(--color-accent-border) bg-(--color-accent-bg) px-6 py-3.5 text-sm font-semibold no-underline transition-colors hover:bg-(--color-accent-bg-md)"
          >
            Voir mes réalisations
            <ArrowRight size={16} color="currentColor" aria-hidden="true" />
          </Link>
          <a
            href="/cv.pdf"
            download
            className="border-border-hover text-foreground hover:border-muted inline-flex min-h-12 items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-medium no-underline transition-colors"
          >
            <Receive size={16} color="currentColor" aria-hidden="true" />
            Télécharger mon CV
          </a>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap gap-6 pt-1 font-mono text-xs">
          {socialLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-muted hover:text-foreground no-underline transition-colors"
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
            className="bg-accent/10 absolute -right-5 -bottom-5 size-full rounded-[1.75rem]"
          />
          <div
            aria-hidden="true"
            className="bg-accent/20 absolute -top-7 -left-7 size-24 rounded-full"
          />
          <div
            aria-hidden="true"
            className="bg-blue/30 absolute top-2/5 -right-3.5 size-7 rotate-[18deg] rounded-lg"
          />

          {/* Gradient border card */}
          <div className="from-accent/50 via-blue/30 to-purple/40 relative rotate-1 rounded-[1.75rem] bg-gradient-to-br p-0.5">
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

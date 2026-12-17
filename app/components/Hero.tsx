import { ArrowRight, Receive } from "iconsax-react";
import Link from "next/link";

function AvatarSVG() {
  return (
    <svg
      role="img"
      aria-label="Portrait illustré d'Elinor"
      viewBox="0 0 400 500"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <circle cx="200" cy="230" r="140" fill="rgba(182,156,255,0.12)" />
      <circle cx="200" cy="230" r="104" fill="rgba(182,156,255,0.08)" />
      <g fontFamily="JetBrains Mono, monospace" fontSize="18" fill="#C9BFEA" opacity="0.55">
        <text x="46" y="96">{"{ }"}</text>
        <text x="304" y="132">{"</>"}</text>
        <text x="318" y="300">{";"}</text>
      </g>
      <g>
        <path d="M52 524 L52 500 C56 404 118 362 200 362 C282 362 344 404 348 500 L348 524 Z" fill="#3B3258" />
        <path d="M166 364 L200 404 L234 364 Z" fill="#2A2340" />
        <rect x="174" y="300" width="52" height="78" rx="22" fill="#8F5A3C" />
        <ellipse cx="200" cy="244" rx="72" ry="84" fill="#A86B48" />
        <path
          d="M124 246 C114 166 156 138 202 138 C252 138 288 168 278 246 C270 206 248 186 200 186 C158 186 134 204 124 246 Z"
          fill="#17181D"
        />
        <g fill="none" stroke="#C9BFEA" strokeWidth="4">
          <circle cx="172" cy="250" r="17" />
          <circle cx="228" cy="250" r="17" />
          <path d="M189 250 h22" />
        </g>
        <ellipse cx="172" cy="251" rx="4.5" ry="6" fill="#17181D" />
        <ellipse cx="228" cy="251" rx="4.5" ry="6" fill="#17181D" />
        <path
          d="M182 292 Q200 306 218 292"
          fill="none"
          stroke="#5A3524"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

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
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-bg)] px-3.5 py-2 font-mono text-xs text-foreground">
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
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-bg)] px-6 py-3.5 text-sm font-semibold text-accent no-underline transition-colors hover:bg-[var(--color-accent-bg-md)]"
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
      <div className="flex min-w-0 flex-[1_1_400px] justify-center">
        <div className="relative w-full max-w-110 pb-6 pr-6">
          {/* Decorative shapes */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 top-6 left-6 rounded-[1.75rem]"
            style={{ background: "var(--color-orange-bg-md)" }}
          />
          <div
            aria-hidden="true"
            className="absolute -top-7 -left-7 size-24 rounded-full"
            style={{ background: "var(--color-accent-bg-lg)" }}
          />
          <div
            aria-hidden="true"
            className="absolute -right-3.5 top-2/5 size-7 rounded-lg"
            style={{ background: "var(--color-blue-border)", transform: "rotate(18deg)" }}
          />

          {/* Carte avatar */}
          <div
            className="relative z-10 w-full overflow-hidden rounded-[1.75rem] border"
            style={{
              aspectRatio: "4 / 5",
              background: "var(--color-surface-2)",
              borderColor: "var(--color-purple-border)",
            }}
          >
            <AvatarSVG />
          </div>
        </div>
      </div>
    </section>
  );
}

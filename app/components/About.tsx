import { Data, Monitor, ShieldTick } from "iconsax-react";
import type { ReactNode } from "react";

type CardColor = "blue" | "purple" | "orange";

interface SpecialtyCard {
  color: CardColor;
  icon: ReactNode;
  title: string;
  description: string;
  tags: string[];
}

const colorMap: Record<CardColor, { card: string; icon: string; tag: string; text: string }> = {
  blue: {
    card: "bg-blue/7 border-blue/22",
    icon: "bg-blue/16 text-blue",
    tag: "bg-blue/12 text-blue",
    text: "text-blue",
  },
  purple: {
    card: "bg-purple/7 border-purple/22",
    icon: "bg-purple/16 text-purple",
    tag: "bg-purple/12 text-purple",
    text: "text-purple",
  },
  orange: {
    card: "bg-orange/7 border-orange/22",
    icon: "bg-orange/16 text-orange",
    tag: "bg-orange/12 text-orange",
    text: "text-orange",
  },
};

const cards: SpecialtyCard[] = [
  {
    color: "blue",
    icon: <Monitor size={24} color="currentColor" aria-hidden="true" />,
    title: "Interfaces",
    description: "Des écrans clairs et maintenables, pensés pour les utilisateurs métier.",
    tags: ["React", "Angular", "Vue.js"],
  },
  {
    color: "purple",
    icon: <Data size={24} color="currentColor" aria-hidden="true" />,
    title: "API & données",
    description: "Back-ends robustes, API documentées et modèles de données solides.",
    tags: ["Java / Spring Boot", "Django", "FastAPI", "PostgreSQL"],
  },
  {
    color: "orange",
    icon: <ShieldTick size={24} color="currentColor" aria-hidden="true" />,
    title: "Qualité & delivery",
    description:
      "Specs fonctionnelles et techniques, tests, documentation et migrations, en Agile.",
    tags: ["JUnit", "Pytest", "Agile"],
  },
];

export default function About() {
  return (
    <section id="apropos" className="border-border flex flex-col gap-12 border-t py-28">
      {/* Section header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-accent font-mono text-sm">01</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">À propos</h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Du cahier des charges à la mise en production : je relie les besoins métier, le code et la
          qualité.
        </p>
      </div>

      {/* Specialty cards */}
      <div className="flex flex-wrap gap-5">
        {cards.map(({ color, icon, title, description, tags }) => {
          const c = colorMap[color];
          return (
            <article
              key={title}
              className={`flex min-w-0 flex-[1_1_18.75rem] flex-col gap-4 rounded-[1.25rem] border p-8 ${c.card}`}
            >
              {/* Icon badge */}
              <span
                className={`inline-flex size-12 items-center justify-center rounded-[0.875rem] ${c.icon}`}
              >
                {icon}
              </span>

              <h3 className="m-0 text-[1.375rem] font-semibold">{title}</h3>

              <p className={`text-secondary m-0 text-[0.9375rem]`}>{description}</p>

              {/* Tech tags */}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {tags.map((tag) => (
                  <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

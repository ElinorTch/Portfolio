import { Chart2, Global, Monitor, SecurityCard } from "iconsax-react";
import type { ReactNode } from "react";

type ProjColor = "accent" | "blue" | "purple" | "orange";

interface Project {
  icon: ReactNode;
  color: ProjColor;
  title: string;
  company: string;
  description: string;
  tags: string[];
}

const colorMap: Record<ProjColor, { card: string; icon: string; tag: string; company: string }> = {
  accent: {
    card: "bg-accent/7 border-accent/22",
    icon: "bg-accent/16 text-accent",
    tag: "bg-accent/12 text-accent",
    company: "text-accent",
  },
  blue: {
    card: "bg-blue/7 border-blue/22",
    icon: "bg-blue/16 text-blue",
    tag: "bg-blue/12 text-blue",
    company: "text-blue",
  },
  purple: {
    card: "bg-purple/7 border-purple/22",
    icon: "bg-purple/16 text-purple",
    tag: "bg-purple/12 text-purple",
    company: "text-purple",
  },
  orange: {
    card: "bg-orange/7 border-orange/22",
    icon: "bg-orange/16 text-orange",
    tag: "bg-orange/12 text-orange",
    company: "text-orange",
  },
};

const projects: Project[] = [
  {
    icon: <Monitor size={22} color="currentColor" aria-hidden="true" />,
    color: "accent",
    title: "Entrée en relation client",
    company: "Société Générale",
    description:
      "Applications bancaires de gestion des flux d'entrée en relation client, avec migration des socles techniques Java / React et renforcement de la qualité via SonarQube et JFrog.",
    tags: ["Java 21", "Spring Boot", "React", "PostgreSQL", "SonarQube"],
  },
  {
    icon: <Chart2 size={22} color="currentColor" aria-hidden="true" />,
    color: "blue",
    title: "Suite d'opérations internes",
    company: "Assystem",
    description:
      "Application de standardisation des processus opérationnels, incluant un logiciel d'extraction de métriques sur fichiers et une migration desktop → web complète.",
    tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "SonarQube"],
  },
  {
    icon: <SecurityCard size={22} color="currentColor" aria-hidden="true" />,
    color: "purple",
    title: "Gestionnaire de licences",
    company: "France Paratonnerres",
    description:
      "Application web et desktop de gestion des licences, avec pipeline CI/CD GitLab et notifications temps réel RabbitMQ pour la distribution des versions applicatives.",
    tags: ["Spring Boot", "Angular", "JavaFX", "RabbitMQ", "GitLab CI/CD"],
  },
  {
    icon: <Global size={22} color="currentColor" aria-hidden="true" />,
    color: "orange",
    title: "Plateforme SaaS en monorepo",
    company: "MBOA Digital",
    description:
      "Application web full-stack en architecture monorepo, infrastructure cloud serverless sur AWS et pipelines CI/CD Bitbucket pour l'automatisation des déploiements.",
    tags: ["NestJS", "React", "Angular", "AWS", "Bitbucket CI/CD"],
  },
];

export default function Projects() {
  return (
    <section id="realisations" className="border-border flex flex-col gap-12 border-t py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-orange font-mono text-sm">04</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">
            Réalisations
          </h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Les projets marquants de mes expériences professionnelles.
        </p>
      </div>

      <div className="flex flex-wrap gap-5">
        {projects.map(({ icon, color, title, company, description, tags }) => {
          const c = colorMap[color];
          return (
            <article
              key={title}
              className={`flex min-w-0 flex-[1_1_22rem] flex-col gap-4 rounded-[1.25rem] border p-8 ${c.card}`}
            >
              <span
                className={`inline-flex size-11 items-center justify-center rounded-[0.875rem] ${c.icon}`}
              >
                {icon}
              </span>

              <div>
                <h3 className="m-0 text-[1.125rem] font-semibold leading-snug">{title}</h3>
                <p className={`m-0 mt-1 font-mono text-xs ${c.company}`}>{company}</p>
              </div>

              <p className="text-secondary m-0 flex-1 text-sm">{description}</p>

              <div className="flex flex-wrap gap-2">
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

import { Chart2, Global, Monitor, SecurityCard } from "iconsax-react";
import Image from "next/image";
import type { ReactNode } from "react";

type ProjColor = "accent" | "blue" | "purple" | "orange";

interface Project {
  icon: ReactNode;
  color: ProjColor;
  title: string;
  company: string;
  description: string;
  tags: string[];
  image: string | null;
  github: string | null;
  demo: string | null;
}

const colorMap: Record<
  ProjColor,
  { card: string; icon: string; tag: string; company: string; placeholder: string; link: string }
> = {
  accent: {
    card: "bg-accent/7 border-accent/22",
    icon: "bg-accent/16 text-accent",
    tag: "bg-accent/12 text-accent",
    company: "text-accent",
    placeholder: "from-accent/20 via-accent/8 to-transparent",
    link: "text-accent hover:text-accent/70",
  },
  blue: {
    card: "bg-blue/7 border-blue/22",
    icon: "bg-blue/16 text-blue",
    tag: "bg-blue/12 text-blue",
    company: "text-blue",
    placeholder: "from-blue/20 via-blue/8 to-transparent",
    link: "text-blue hover:text-blue/70",
  },
  purple: {
    card: "bg-purple/7 border-purple/22",
    icon: "bg-purple/16 text-purple",
    tag: "bg-purple/12 text-purple",
    company: "text-purple",
    placeholder: "from-purple/20 via-purple/8 to-transparent",
    link: "text-purple hover:text-purple/70",
  },
  orange: {
    card: "bg-orange/7 border-orange/22",
    icon: "bg-orange/16 text-orange",
    tag: "bg-orange/12 text-orange",
    company: "text-orange",
    placeholder: "from-orange/20 via-orange/8 to-transparent",
    link: "text-orange hover:text-orange/70",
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
    image: null, // place screenshot at /public/projects/sg.png
    github: null,
    demo: null,
  },
  {
    icon: <Chart2 size={22} color="currentColor" aria-hidden="true" />,
    color: "blue",
    title: "Suite d'opérations internes",
    company: "Assystem",
    description:
      "Application de standardisation des processus opérationnels, incluant un logiciel d'extraction de métriques sur fichiers et une migration desktop → web complète.",
    tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "SonarQube"],
    image: null, // place screenshot at /public/projects/assystem.png
    github: null,
    demo: null,
  },
  {
    icon: <SecurityCard size={22} color="currentColor" aria-hidden="true" />,
    color: "purple",
    title: "Gestionnaire de licences",
    company: "France Paratonnerres",
    description:
      "Application web et desktop de gestion des licences, avec pipeline CI/CD GitLab et notifications temps réel RabbitMQ pour la distribution des versions applicatives.",
    tags: ["Spring Boot", "Angular", "JavaFX", "RabbitMQ", "GitLab CI/CD"],
    image: null, // place screenshot at /public/projects/fp.png
    github: null,
    demo: null,
  },
  {
    icon: <Global size={22} color="currentColor" aria-hidden="true" />,
    color: "orange",
    title: "Plateforme SaaS en monorepo",
    company: "MBOA Digital",
    description:
      "Application web full-stack en architecture monorepo, infrastructure cloud serverless sur AWS et pipelines CI/CD Bitbucket pour l'automatisation des déploiements.",
    tags: ["NestJS", "React", "Angular", "AWS", "Bitbucket CI/CD"],
    image: null, // place screenshot at /public/projects/mboa.png
    github: null,
    demo: null,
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
        {projects.map(({ icon, color, title, company, description, tags, image, github, demo }) => {
          const c = colorMap[color];
          const hasLinks = github !== null || demo !== null;
          return (
            <article
              key={title}
              className={`flex min-w-0 flex-[1_1_22rem] flex-col overflow-hidden rounded-[1.25rem] border ${c.card}`}
            >
              {/* Preview image or gradient placeholder */}
              <div className="relative h-44 w-full overflow-hidden">
                {image ? (
                  <Image src={image} alt={`Aperçu — ${title}`} fill className="object-cover" />
                ) : (
                  <div className={`h-full w-full bg-gradient-to-br ${c.placeholder}`}>
                    {/* Decorative blobs */}
                    <div className="absolute -top-6 -right-6 size-28 rounded-full bg-current opacity-[0.07]" />
                    <div className="absolute -bottom-4 -left-4 size-20 rounded-full bg-current opacity-[0.05]" />
                    <div className="absolute top-1/2 right-1/4 size-10 rotate-12 rounded-lg bg-current opacity-[0.06]" />
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col gap-4 p-7">
                {/* Icon + title + company */}
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] ${c.icon}`}
                  >
                    {icon}
                  </span>
                  <div>
                    <h3 className="m-0 text-[1.0625rem] font-semibold leading-snug">{title}</h3>
                    <p className={`m-0 mt-0.5 font-mono text-xs ${c.company}`}>{company}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-secondary m-0 flex-1 text-sm">{description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {hasLinks && (
                  <div className="flex gap-5 border-t border-current/10 pt-4">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 font-mono text-xs no-underline transition-opacity ${c.link}`}
                      >
                        GitHub
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 font-mono text-xs no-underline transition-opacity ${c.link}`}
                      >
                        Démo live
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

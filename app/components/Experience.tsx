import Image from "next/image";

type ExpColor = "accent" | "blue" | "purple" | "orange";

const colorMap: Record<
  ExpColor,
  { numText: string; tag: string; border: string; badge: string }
> = {
  accent: {
    numText: "text-accent",
    tag: "bg-accent/12 text-accent",
    border: "border-accent/25",
    badge: "bg-accent/16 text-accent",
  },
  blue: {
    numText: "text-blue",
    tag: "bg-blue/12 text-blue",
    border: "border-blue/25",
    badge: "bg-blue/16 text-blue",
  },
  purple: {
    numText: "text-purple",
    tag: "bg-purple/12 text-purple",
    border: "border-purple/25",
    badge: "bg-purple/16 text-purple",
  },
  orange: {
    numText: "text-orange",
    tag: "bg-orange/12 text-orange",
    border: "border-orange/25",
    badge: "bg-orange/16 text-orange",
  },
};

interface Exp {
  company: string;
  abbr: string;
  role: string;
  stack: string;
  period: string;
  color: ExpColor;
  tags: string[];
  bullets: string[];
  logo: string | null;
  website: string | null;
}

const experiences: Exp[] = [
  {
    company: "Société Générale",
    abbr: "SG",
    role: "Ingénieur Full Stack",
    stack: "Java · React · PostgreSQL",
    period: "Sept. 2026 — Présent",
    color: "accent",
    tags: ["Java 21", "Spring Boot", "React", "PostgreSQL", "JUnit", "SonarQube", "JFrog"],
    bullets: [
      "Développement et correction de fonctionnalités sur les applications d'entrée en relation client.",
      "Migration des socles techniques de l'application (Java / Spring Boot, dépendances React).",
      "Renforcement de la qualité logicielle : tests unitaires et d'intégration, analyse statique via SonarQube et JFrog.",
      "Travail en méthodologie Agile/Scrum dans un environnement bancaire réglementé.",
    ],
    logo: "/logos/sg.jpg", // place logo at /public/logos/sg.png
    website: "https://www.societegenerale.com/fr", // e.g. "https://www.societegenerale.com"
  },
  {
    company: "Assystem",
    abbr: "AS",
    role: "Ingénieur Full Stack",
    stack: "Java · Angular · PostgreSQL",
    period: "Sept. 2025 — Août 2026",
    color: "blue",
    tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "SonarQube", "GitLab CI/CD"],
    bullets: [
      "Conception et développement d'une application interne de standardisation des processus opérationnels.",
      "Développement d'un logiciel de traitement de fichiers pour extraction de métriques.",
      "Migration d'une application desktop vers une solution web.",
      "Animation de réunions, ateliers de cadrage et mise en place de SonarQube dans la chaîne CI.",
    ],
    logo: "/logos/assystem.png", // place logo at /public/logos/assystem.png
    website: "https://www.assystem.com/fr/", // e.g. "https://www.assystem.com"
  },
  {
    company: "France Paratonnerres",
    abbr: "FP",
    role: "Développeur Full Stack",
    stack: "Java · Angular · PostgreSQL",
    period: "Avr. 2025 — Sept. 2025",
    color: "purple",
    tags: ["Java", "Spring Boot", "Angular", "JavaFX", "GitLab CI/CD", "RabbitMQ"],
    bullets: [
      "Conception et développement d'une application web de gestion des licences et utilisateurs.",
      "Développement d'une application desktop JavaFX intégrée à un back-end Spring Boot.",
      "Mise en place d'un pipeline CI/CD GitLab (build, tests, déploiement web).",
      "Notifications en temps réel via RabbitMQ pour la gestion des versions de l'application desktop.",
    ],
    logo: "/logos/fp.png", // place logo at /public/logos/fp.png`
    website: "https://www.france-paratonnerres.com/",
  },
  {
    company: "MBOA Digital",
    abbr: "MB",
    role: "Développeur Full Stack",
    stack: "NestJS · Angular · React",
    period: "Avr. 2024 — Août 2024",
    color: "orange",
    tags: ["NestJS", "Angular", "React", "AWS", "Bitbucket CI/CD", "Monorepo"],
    bullets: [
      "Développement d'une application web complète en architecture front/back monorepo.",
      "Mise en place d'une infrastructure cloud serverless sur AWS.",
      "Pipelines CI/CD Bitbucket : intégration continue, tests automatisés, déploiements cloud.",
      "Participation active aux cérémonies Agile (daily, sprint planning, rétrospectives).",
    ],
    logo: "/logos/mboadigital.jpg", // place logo at /public/logos/mboa.png
    website: "https://mboadigital.tech/home",
  },
];

export default function Experience() {
  return (
    <section id="experiences" className="border-border flex flex-col gap-12 border-t py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-purple font-mono text-sm">03</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">
            Expériences
          </h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Quatre missions, sur des stacks et des enjeux variés.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {experiences.map(({ company, abbr, role, stack, period, color, tags, bullets, logo, website }) => {
          const c = colorMap[color];
          return (
            <article
              key={company}
              className={`bg-surface/40 rounded-[1.25rem] border p-8 ${c.border}`}
            >
              {/* Header: logo + company info + period */}
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Logo or abbr badge */}
                  {logo ? (
                    <Image
                      src={logo}
                      alt={`Logo ${company}`}
                      width={40}
                      height={40}
                      className="shrink-0 rounded-lg object-contain"
                    />
                  ) : (
                    <span
                      className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${c.badge}`}
                    >
                      {abbr}
                    </span>
                  )}

                  <div>
                    <h3 className="m-0 text-[1.25rem] font-semibold">{company}</h3>
                    <p className="text-secondary m-0 font-mono text-sm">
                      {role} · {stack}
                    </p>
                  </div>
                </div>
                <span className={`shrink-0 font-mono text-xs ${c.numText}`}>{period}</span>
              </div>

              {/* Tags */}
              <div className="mb-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bullets */}
              <ul className="text-secondary m-0 flex list-disc flex-col gap-1.5 pl-5 text-sm">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              {/* Website link */}
              {website && (
                <div className="mt-5 border-t border-current/10 pt-4">
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-mono text-xs no-underline transition-opacity hover:opacity-70 ${c.numText}`}
                  >
                    {website.replace(/^https?:\/\/(www\.)?/, "")}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

import Image from "next/image";

type ExpColor = "accent" | "blue" | "purple" | "orange";

const colorMap: Record<ExpColor, { period: string; tag: string; badge: string; dot: string }> = {
  accent: {
    period: "text-accent",
    tag: "bg-accent/12 text-accent",
    badge: "bg-accent/16 text-accent",
    dot: "bg-accent",
  },
  blue: {
    period: "text-blue",
    tag: "bg-blue/12 text-blue",
    badge: "bg-blue/16 text-blue",
    dot: "bg-blue",
  },
  purple: {
    period: "text-purple",
    tag: "bg-purple/12 text-purple",
    badge: "bg-purple/16 text-purple",
    dot: "bg-purple",
  },
  orange: {
    period: "text-orange",
    tag: "bg-orange/12 text-orange",
    badge: "bg-orange/16 text-orange",
    dot: "bg-orange",
  },
};

interface Exp {
  company: string;
  abbr: string;
  role: string;
  stack: string;
  period: string;
  duration: string;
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
    duration: "4 mois",
    color: "accent",
    tags: ["Java 21", "Spring Boot", "React", "PostgreSQL", "JUnit", "SonarQube", "JFrog"],
    bullets: [
      "Développement de fonctionnalités sur les applications d'entrée en relation client.",
      "Migration des socles techniques Java / Spring Boot et dépendances React.",
      "Qualité logicielle : tests unitaires, analyse statique SonarQube et JFrog.",
      "Agile/Scrum en environnement bancaire réglementé.",
    ],
    logo: "/logos/sg.jpg",
    website: "https://www.societegenerale.com/fr",
  },
  {
    company: "Assystem",
    abbr: "AS",
    role: "Ingénieur Full Stack",
    stack: "Java · Angular · PostgreSQL",
    period: "Sept. 2025 — Août 2026",
    duration: "11 mois",
    color: "blue",
    tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "SonarQube", "GitLab CI/CD"],
    bullets: [
      "Application interne de standardisation des processus opérationnels.",
      "Logiciel de traitement de fichiers pour extraction de métriques.",
      "Migration d'une application desktop vers le web.",
      "Mise en place de SonarQube dans la chaîne CI/CD.",
    ],
    logo: "/logos/assystem.png",
    website: "https://www.assystem.com/fr/",
  },
  {
    company: "France Paratonnerres",
    abbr: "FP",
    role: "Développeur Full Stack",
    stack: "Java · Angular · PostgreSQL",
    period: "Avr. 2025 — Sept. 2025",
    duration: "6 mois",
    color: "purple",
    tags: ["Java", "Spring Boot", "Angular", "JavaFX", "GitLab CI/CD", "RabbitMQ"],
    bullets: [
      "Application web de gestion des licences et utilisateurs.",
      "Application desktop JavaFX connectée à un back-end Spring Boot.",
      "Pipeline CI/CD GitLab : build, tests, déploiement.",
      "Notifications temps réel via RabbitMQ.",
    ],
    logo: "/logos/fp.png",
    website: "https://www.france-paratonnerres.com/",
  },
  {
    company: "MBOA Digital",
    abbr: "MB",
    role: "Développeur Full Stack",
    stack: "NestJS · Angular · React",
    period: "Avr. 2024 — Août 2024",
    duration: "5 mois",
    color: "orange",
    tags: ["NestJS", "Angular", "React", "AWS", "Bitbucket CI/CD", "Monorepo"],
    bullets: [
      "Application web full stack en architecture monorepo front/back.",
      "Infrastructure cloud serverless sur AWS.",
      "Pipelines CI/CD Bitbucket : tests automatisés et déploiements cloud.",
      "Cérémonies Agile : daily, sprint planning, rétrospectives.",
    ],
    logo: "/logos/mboadigital.jpg",
    website: "https://mboadigital.tech/home",
  },
];

export default function Experience() {
  return (
    <section id="experiences" className="border-border flex flex-col gap-12 border-t py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-orange font-mono text-sm">04</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">Parcours</h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Quatre missions, sur des stacks et des enjeux variés.
        </p>
      </div>

      {/* Timeline — border-l on the list ensures a continuous line */}
      <ol className="border-border flex flex-col border-l">
        {experiences.map(({ company, abbr, role, stack, period, duration, color, tags, bullets, logo, website }) => {
          const c = colorMap[color];
          return (
            <li key={company} className="relative pl-10 pb-12 last:pb-0">
              {/* Dot centered on the border line */}
              <span
                className={`absolute -left-[0.375rem] top-1 size-3 shrink-0 rounded-full ring-4 ring-background ${c.dot}`}
              />

              {/* Period + duration */}
              <div className="mb-2 flex items-center gap-2">
                <p className={`m-0 font-mono text-xs ${c.period}`}>{period}</p>
                <span className="text-muted font-mono text-xs">· {duration}</span>
              </div>

              {/* Company + logo */}
              <div className="mb-4 flex items-center gap-3">
                {logo ? (
                  <Image
                    src={logo}
                    alt={`Logo ${company}`}
                    width={36}
                    height={36}
                    className="shrink-0 rounded-lg object-contain"
                  />
                ) : (
                  <span
                    className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${c.badge}`}
                  >
                    {abbr}
                  </span>
                )}
                <div>
                  <h3 className="m-0 flex items-center gap-1.5 text-xl font-semibold">
                    {company}
                    {website && (
                      <a
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center no-underline transition-opacity hover:opacity-60 ${c.period}`}
                        aria-label={`Site de ${company}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    )}
                  </h3>
                  <p className="text-secondary m-0 font-mono text-sm">{role} · {stack}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bullets */}
              <ul className="text-secondary flex list-none flex-col gap-1.5 pl-0 text-sm">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className={`mt-[0.35rem] size-1.5 shrink-0 rounded-full opacity-50 ${c.dot}`} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      {/* Formation */}
      <div className="border-border border-t pt-10">
        <p className="text-muted mb-6 font-mono text-xs uppercase tracking-widest">{"// formation"}</p>
        <ol className="border-border flex flex-col border-l">
          <li className="relative pl-10 pb-8">
            <span className="bg-accent absolute -left-1.5 top-1 size-3 rounded-full ring-4 ring-background" />
            <p className="text-accent m-0 font-mono text-xs">2026 — 2028</p>
            <p className="text-foreground m-0 mt-0.5 font-semibold">MSc Cloud Computing</p>
            <p className="text-secondary m-0 text-sm">Epitech</p>
          </li>
          <li className="relative pl-10">
            <span className="bg-blue absolute -left-1.5 top-1 size-3 rounded-full ring-4 ring-background" />
            <p className="text-blue m-0 font-mono text-xs">jusqu&apos;en 2026</p>
            <p className="text-foreground m-0 mt-0.5 font-semibold">Diplome d&apos;ingénieur Informatique</p>
            <p className="text-secondary m-0 text-sm">3IL — Institut d&apos;Ingénierie Informatique de Limoges</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

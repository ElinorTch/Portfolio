import Image from "next/image";

type ProjColor = "accent" | "blue" | "purple" | "orange";

const colorMap: Record<
  ProjColor,
  { letter: string; comment: string; tag: string; meta: string; border: string; link: string; placeholder: string; dot: string }
> = {
  accent: {
    letter: "text-accent",
    comment: "text-accent",
    tag: "bg-accent/12 text-accent",
    meta: "text-accent/60",
    border: "border-accent/20",
    link: "text-accent hover:opacity-70",
    placeholder: "from-accent/18 via-accent/6 to-transparent",
    dot: "bg-accent",
  },
  blue: {
    letter: "text-blue",
    comment: "text-blue",
    tag: "bg-blue/12 text-blue",
    meta: "text-blue/60",
    border: "border-blue/20",
    link: "text-blue hover:opacity-70",
    placeholder: "from-blue/18 via-blue/6 to-transparent",
    dot: "bg-blue",
  },
  purple: {
    letter: "text-purple",
    comment: "text-purple",
    tag: "bg-purple/12 text-purple",
    meta: "text-purple/60",
    border: "border-purple/20",
    link: "text-purple hover:opacity-70",
    placeholder: "from-purple/18 via-purple/6 to-transparent",
    dot: "bg-purple",
  },
  orange: {
    letter: "text-orange",
    comment: "text-orange",
    tag: "bg-orange/12 text-orange",
    meta: "text-orange/60",
    border: "border-orange/20",
    link: "text-orange hover:opacity-70",
    placeholder: "from-orange/18 via-orange/6 to-transparent",
    dot: "bg-orange",
  },
};

interface ProjectImage {
  src: string;
  caption?: string;
}

interface Project {
  letter: string;
  color: ProjColor;
  title: string;
  company: string;
  type: string;
  team: string;
  context: string;
  features: string[];
  tags: string[];
  images: ProjectImage[];
  github: string | null;
  demo: string | null;
}

const projects: Project[] = [
  {
    letter: "A",
    color: "accent",
    title: "Entrée en relation client",
    company: "Société Générale",
    type: "Application bancaire",
    team: "Équipe Agile / Scrum, environnement réglementé",
    context:
      "Maintenance et évolution des applications de gestion des flux d'entrée en relation client pour une grande banque française, avec refonte progressive des socles techniques.",
    features: [
      "Développement et correction de fonctionnalités métier sur les flows d'onboarding client",
      "Migration des socles techniques : montée de version Java / Spring Boot et dépendances React",
      "Renforcement de la qualité : tests unitaires JUnit, intégration Jest, analyse statique via SonarQube et JFrog",
    ],
    tags: ["Java 21", "Spring Boot", "React", "PostgreSQL", "JUnit", "SonarQube", "JFrog"],
    images: [],
    // images: [
    //   { src: "/projects/sg-1.png", caption: "Vue du formulaire d'entrée en relation" },
    //   { src: "/projects/sg-2.png", caption: "Dashboard de suivi des dossiers" },
    // ],
    github: null,
    demo: null,
  },
  {
    letter: "B",
    color: "blue",
    title: "Suite d'opérations internes",
    company: "Assystem",
    type: "Outillage interne, standardisation des process",
    team: "Projet en autonomie, coordination équipes métier",
    context:
      "Création d'une suite d'outils pour uniformiser les opérations internes, avec migration d'une application desktop existante vers une solution web moderne.",
    features: [
      "Application web de standardisation des processus opérationnels pour les équipes terrain",
      "Logiciel de traitement de fichiers pour extraction automatique de métriques",
      "Migration complète d'une application desktop vers une solution web Angular",
      "Intégration de SonarQube dans la chaîne CI GitLab pour l'analyse statique continue",
    ],
    tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "SonarQube", "GitLab CI/CD"],
    images: [],
    // images: [
    //   { src: "/projects/assystem-1.png", caption: "Interface de standardisation des process" },
    // ],
    github: null,
    demo: null,
  },
  {
    letter: "C",
    color: "purple",
    title: "Gestionnaire de licences",
    company: "France Paratonnerres",
    type: "Application web & desktop, gestion de licences",
    team: "Projet en autonomie, contact direct utilisateurs finaux",
    context:
      "Conception from-scratch d'un système de gestion de licences couvrant à la fois une interface web pour les administrateurs et une application desktop pour les techniciens terrain.",
    features: [
      "Application web Angular de gestion des licences et des utilisateurs avec back-end Spring Boot",
      "Application desktop JavaFX intégrée au même back-end pour les fonctionnalités terrain",
      "Pipeline CI/CD GitLab pour l'automatisation du build, des tests et du déploiement web",
      "Notifications en temps réel via RabbitMQ pour la distribution des nouvelles versions desktop",
    ],
    tags: ["Java", "Spring Boot", "Angular", "JavaFX", "RabbitMQ", "GitLab CI/CD"],
    images: [],
    // images: [
    //   { src: "/projects/fp-1.png", caption: "Vue de gestion des licences" },
    //   { src: "/projects/fp-2.png", caption: "Application desktop JavaFX" },
    // ],
    github: null,
    demo: null,
  },
  {
    letter: "D",
    color: "orange",
    title: "Plateforme SaaS en monorepo",
    company: "MBOA Digital",
    type: "Plateforme SaaS, infrastructure cloud serverless",
    team: "Équipe de 4 développeurs, cérémonies Agile",
    context:
      "Développement d'une application web complète en architecture monorepo front/back, avec mise en place de l'infrastructure cloud serverless sur AWS et automatisation des déploiements.",
    features: [
      "Application web full-stack NestJS / Angular / React en architecture monorepo",
      "Infrastructure cloud serverless déployée sur AWS (Lambda, S3, API Gateway)",
      "Pipelines CI/CD Bitbucket : intégration continue, tests automatisés, déploiements cloud",
    ],
    tags: ["NestJS", "Angular", "React", "AWS", "Bitbucket CI/CD", "Monorepo"],
    images: [],
    // images: [
    //   { src: "/projects/mboa-1.png", caption: "Vue principale de la plateforme" },
    // ],
    github: null,
    demo: null,
  },
];

export default function Projects() {
  return (
    <section id="realisations" className="border-border flex flex-col border-t py-28">
      {/* Section header */}
      <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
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

      {/* Project articles */}
      <div className="flex flex-col">
        {projects.map(({ letter, color, title, company, type, team, context, features, tags, images, github, demo }, idx) => {
          const c = colorMap[color];
          const hasLinks = github !== null || demo !== null;
          const isLast = idx === projects.length - 1;

          return (
            <article
              key={title}
              className={!isLast ? `border-b ${c.border} mb-16 pb-16` : ""}
            >
              {/* Title row */}
              <div className="mb-8 flex items-baseline gap-5">
                <span
                  className={`shrink-0 select-none font-mono text-[4.5rem] font-bold leading-none opacity-25 ${c.letter}`}
                  aria-hidden="true"
                >
                  {letter}
                </span>
                <div>
                  <h3 className="m-0 text-[1.75rem] font-semibold leading-tight tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className={`m-0 mt-1 font-mono text-sm ${c.meta}`}>{company}</p>
                </div>
              </div>

              {/* Meta row */}
              <div className={`mb-10 grid grid-cols-2 gap-6 border-y ${c.border} py-5`}>
                <div>
                  <p className="text-muted mb-1 font-mono text-[0.7rem] uppercase tracking-widest">
                    type
                  </p>
                  <p className="text-secondary m-0 text-sm">{type}</p>
                </div>
                <div>
                  <p className="text-muted mb-1 font-mono text-[0.7rem] uppercase tracking-widest">
                    équipe
                  </p>
                  <p className="text-secondary m-0 text-sm">{team}</p>
                </div>
              </div>

              {/* Main content: text left + photos right */}
              <div className="flex flex-wrap items-start gap-12">

                {/* Left column: text + tags + links */}
                <div className="flex min-w-0 flex-[1_1_26rem] flex-col gap-7">
                  {/* Context */}
                  <div>
                    <p className={`m-0 mb-2 font-mono text-sm font-medium ${c.comment}`}>
                      {"// le contexte"}
                    </p>
                    <p className="text-secondary m-0 text-[0.9375rem] leading-relaxed">
                      {context}
                    </p>
                  </div>

                  {/* Features */}
                  <div>
                    <p className={`m-0 mb-3 font-mono text-sm font-medium ${c.comment}`}>
                      {"// ce que ça fait"}
                    </p>
                    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                      {features.map((f) => (
                        <li key={f} className="text-secondary flex items-start gap-3 text-[0.9375rem]">
                          <span className={`mt-[0.45rem] size-1.5 shrink-0 rounded-full ${c.dot} opacity-70`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {hasLinks && (
                    <div className="flex gap-5">
                      {github && (
                        <a
                          href={github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 font-mono text-xs no-underline transition-opacity ${c.link}`}
                        >
                          GitHub ↗
                        </a>
                      )}
                      {demo && (
                        <a
                          href={demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 font-mono text-xs no-underline transition-opacity ${c.link}`}
                        >
                          Démo live ↗
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Right column: photos (stacked vertically) */}
                <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-4">
                  {images.length > 0 ? (
                    images.map((img, i) => (
                      <figure key={i} className="m-0 overflow-hidden rounded-[1rem]">
                        <Image
                          src={img.src}
                          alt={img.caption ?? `${title} — capture ${i + 1}`}
                          width={800}
                          height={500}
                          className="block w-full object-cover"
                        />
                        {img.caption && (
                          <figcaption className="text-muted mt-2 font-mono text-xs">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))
                  ) : (
                    /* Gradient placeholder */
                    <div
                      className={`relative flex h-72 w-full items-center justify-center overflow-hidden rounded-[1rem] bg-gradient-to-br ${c.placeholder}`}
                    >
                      <span
                        className={`pointer-events-none select-none font-mono text-[7rem] font-bold leading-none opacity-[0.08] ${c.letter}`}
                        aria-hidden="true"
                      >
                        {letter}
                      </span>
                      <p className="text-muted absolute right-4 bottom-4 font-mono text-xs">
                        screenshot à venir
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

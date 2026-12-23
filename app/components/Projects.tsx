import Image from "next/image";

type ProjColor = "accent" | "blue" | "purple" | "orange" | "yellow";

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
  yellow: {
    letter: "text-yellow",
    comment: "text-yellow",
    tag: "bg-yellow/12 text-yellow",
    meta: "text-yellow/60",
    border: "border-yellow/20",
    link: "text-yellow hover:opacity-70",
    placeholder: "from-yellow/18 via-yellow/6 to-transparent",
    dot: "bg-yellow",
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
  featuresLabel?: string;
  features: string[];
  tags: string[];
  images: ProjectImage[];
  imageLayout?: "stack" | "row" | "row-staggered";
  github: string | null;
  demo: string | null;
}

const featured: Project[] = [
  {
    letter: "A",
    color: "yellow",
    title: "Flexyri",
    company: "Projet personnel",
    type: "SaaS · Gestion de bureaux flex office",
    team: "En binôme, deux ingénieurs logiciels",
    context:
      "Les bureaux ne sont jamais pleins ni vides en même temps, et les tableurs partagés ne suivent plus le rythme. Flexyri centralise la gestion du flex office : réservations, règles de présence, visibilité d'équipe.",
    featuresLabel: "// ce que j'y ai fait",
    features: [
      "Réservation de postes et places de parking sur un plan interactif, avec favoris",
      "Vue hebdomadaire de l'organisation : bureau, télétravail ou absence, par jour",
      "Règles de présence paramétrables (ex. 3 jours/semaine) avec suivi d'équipe",
      "Réservations récurrentes (ex. mardis et jeudis) et support multi-tenant",
      "Interface disponible en 8 langues",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "PostgreSQL", "Cloudflare Workers"],
    images: [
      { src: "/projects/flexyri-espaces.png", caption: "Plan de l'étage avec réservation des postes disponibles" },
      { src: "/projects/flexyri-semaine.png", caption: "Vue hebdomadaire de l'organisation de l'équipe" },
    ],
    github: null,
    demo: "https://flexyri.com",
  },
  {
    letter: "B",
    color: "accent",
    title: "Colifast",
    company: "Projet personnel",
    type: "Application mobile & web · Livraison de colis",
    team: "En équipe de 3 développeurs",
    context:
      "Plateforme de livraison de colis permettant aux expéditeurs d'envoyer et aux livreurs de gérer leurs courses, avec suivi en temps réel et applications dédiées pour chaque profil.",
    featuresLabel: "// ce que j'y ai fait",
    features: [
      "Processus d'envoi de colis en 3 étapes, guidé et intuitif",
      "Suivi en temps réel du colis jusqu'à la porte, avec informations sur le livreur",
      "Système de notation des livreurs après chaque livraison",
      "Applications dédiées expéditeur et livreur, plus interface web",
    ],
    tags: ["Expo", "React Native", "Spring Boot", "Java 21", "Turborepo"],
    images: [
      { src: "/projects/colifast-expedier.png", caption: "Formulaire d'envoi de colis — étape 2" },
      { src: "/projects/colifast-suivi.png", caption: "Suivi de livraison en temps réel avec détails du livreur" },
    ],
    imageLayout: "row-staggered",
    github: null,
    demo: null,
  },
  {
    letter: "C",
    color: "blue",
    title: "Entrée en relation client",
    company: "Société Générale",
    type: "Application bancaire",
    team: "Équipe de 10 membres, Agile / Scrum, environnement réglementé",
    context:
      "Maintenance et évolution des applications de gestion des flux d'entrée en relation client pour une grande banque française, avec refonte progressive des socles techniques.",
    features: [
      "Développement et correction de fonctionnalités métier sur les flows d'onboarding client",
      "Migration des socles techniques : montée de version Java / Spring Boot et dépendances React",
      "Renforcement de la qualité : tests unitaires JUnit, intégration Jest, analyse statique via SonarQube et JFrog",
    ],
    tags: ["Java 21", "Spring Boot", "React", "Redux", "Jenkins", "PostgreSQL", "JUnit", "SonarQube", "JFrog"],
    images: [],
    github: null,
    demo: null,
  },
];

const cards: Project[] = [
  {
    letter: "D",
    color: "purple",
    title: "APX",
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
    github: null,
    demo: null,
  },
  {
    letter: "E",
    color: "orange",
    title: "IonExpert",
    company: "France Paratonnerres",
    type: "Application web & desktop, analyse de risques foudre",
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
    github: null,
    demo: null,
  },
  {
    letter: "F",
    color: "accent",
    title: "Coworkrz",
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
    github: null,
    demo: null,
  },
  {
    letter: "G",
    color: "yellow",
    title: "Madj Game",
    company: "Projet scolaire",
    type: "Jeu de plateau · Algorithmique",
    team: "Projet en binôme",
    context:
      "Jeu de plateau à deux joueurs sur une grille de taille personnalisable. L'enjeu principal était l'implémentation algorithmique du moteur de jeu.",
    features: [
      "Gameplay tour par tour sur grille de taille variable",
      "Logique de déplacement et de victoire entièrement algorithmique",
    ],
    tags: ["JavaScript", "HTML", "CSS"],
    images: [
      { src: "/projects/madj-home.png", caption: "" },
    ],
    github: null,
    demo: "https://madj.elinortchamo.dev/",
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
      </div>

      {/* Featured articles — A, B, C */}
      <div className="flex flex-col">
        {featured.map(({ letter, color, title, company, type, team, context, featuresLabel, features, tags, images, imageLayout, github, demo }, idx) => {
          const c = colorMap[color];
          const isLast = idx === featured.length - 1;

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
                  <h3 className="m-0 flex items-center gap-2 text-[1.75rem] font-semibold leading-tight tracking-[-0.02em]">
                    {title}
                    {demo && (
                      <a href={demo} target="_blank" rel="noopener noreferrer"
                        className={`inline-flex items-center no-underline transition-opacity hover:opacity-60 ${c.link}`}
                        aria-label={`Voir ${title}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    )}
                    {github && (
                      <a href={github} target="_blank" rel="noopener noreferrer"
                        className={`inline-flex items-center no-underline transition-opacity hover:opacity-60 ${c.link}`}
                        aria-label={`GitHub ${title}`}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    )}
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

              {/* Main content */}
              {images.length > 0 ? (
                /* — WITH images: context + features in left col, photos in right col — */
                <div className="flex flex-wrap items-start gap-12">

                  {/* Left: context + features + tags + links */}
                  <div className="flex min-w-0 flex-[1_1_26rem] flex-col gap-7">
                    <div>
                      <p className={`m-0 mb-2 font-mono text-sm font-medium ${c.comment}`}>{"// le contexte"}</p>
                      <p className="text-secondary m-0 text-[0.9375rem] leading-relaxed">{context}</p>
                    </div>
                    <div>
                      <p className={`m-0 mb-3 font-mono text-sm font-medium ${c.comment}`}>
                        {featuresLabel ?? "// ce que j'y ai fait"}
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
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  {/* Right: photos */}
                  <div className="flex min-w-0 flex-[1_1_22rem] flex-col">
                    {(!imageLayout || imageLayout === "stack") && (
                      <div className="flex flex-col gap-5">
                        {images.map((img, i) => (
                          <figure key={i} className="border-surface-3 m-0 overflow-hidden rounded-2xl border shadow-md">
                            <Image
                              src={img.src}
                              alt={img.caption ?? `${title} — capture ${i + 1}`}
                              width={900}
                              height={560}
                              className="block w-full"
                            />
                            {img.caption && (
                              <figcaption className="text-muted mt-2 px-1 font-mono text-xs">
                                {img.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}

                    {imageLayout === "row" && (
                      <div className="flex gap-4">
                        {images.map((img, i) => (
                          <figure key={i} className="border-surface-3 m-0 min-w-0 flex-1 overflow-hidden rounded-2xl border shadow-md">
                            <Image
                              src={img.src}
                              alt={img.caption ?? `${title} — capture ${i + 1}`}
                              width={400}
                              height={700}
                              className="block w-full"
                            />
                            {img.caption && (
                              <figcaption className="text-muted mt-2 font-mono text-xs">
                                {img.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    )}

                    {imageLayout === "row-staggered" && (
                      <div className="flex items-start gap-4 pt-6 pb-10">
                        {images.map((img, i) => (
                          <div key={i} className="min-w-0 flex-1">
                            <figure
                              className={`border-surface-3 m-0 overflow-hidden rounded-2xl border shadow-xl ${
                                i % 2 === 0 ? "translate-y-5" : "-translate-y-3"
                              }`}
                            >
                              <Image
                                src={img.src}
                                alt={img.caption ?? `${title} — capture ${i + 1}`}
                                width={390}
                                height={844}
                                className="block w-full"
                              />
                            </figure>
                            {img.caption && (
                              <p className={`text-muted mt-3 font-mono text-xs ${i % 2 === 0 ? "translate-y-5" : "-translate-y-3"}`}>
                                {img.caption}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              ) : (
                /* — WITHOUT images: context left | features right, tags full width below — */
                <div className="flex flex-col gap-8">
                  <div className="flex flex-wrap items-start gap-12">
                    <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-3">
                      <p className={`m-0 font-mono text-sm font-medium ${c.comment}`}>{"// le contexte"}</p>
                      <p className="text-secondary m-0 text-[0.9375rem] leading-relaxed">{context}</p>
                    </div>
                    <div className="flex min-w-0 flex-[1_1_22rem] flex-col gap-3">
                      <p className={`m-0 font-mono text-sm font-medium ${c.comment}`}>
                        {featuresLabel ?? "// ce que j'y ai fait"}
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
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs ${c.tag}`}>{tag}</span>
                    ))}
                  </div>

                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Other projects — D, E, F as cards */}
      <div className="mt-16">
        <p className="text-muted mb-6 font-mono text-xs uppercase tracking-widest">{"// autres projets"}</p>
        <div className="flex flex-wrap gap-5">
          {cards.map(({ letter, color, title, company, type, context, tags, images, github, demo }) => {
            const c = colorMap[color];
            return (
              <article
                key={title}
                className={`bg-surface/40 flex w-72 flex-none flex-col overflow-hidden rounded-[1.25rem] border ${c.border}`}
              >
                {images[0] && (
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={images[0].src}
                      alt={images[0].caption ?? `${title} — aperçu`}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="m-0 flex items-center gap-1.5 text-base font-semibold leading-snug">
                        {title}
                        {demo && (
                          <a href={demo} target="_blank" rel="noopener noreferrer"
                            className={`inline-flex items-center no-underline transition-opacity hover:opacity-60 ${c.link}`}
                            aria-label={`Voir ${title}`}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                        )}
                        {github && (
                          <a href={github} target="_blank" rel="noopener noreferrer"
                            className={`inline-flex items-center no-underline transition-opacity hover:opacity-60 ${c.link}`}
                            aria-label={`GitHub ${title}`}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                        )}
                      </h3>
                      <p className={`m-0 mt-0.5 font-mono text-xs ${c.meta}`}>{company}</p>
                    </div>
                    <span className={`select-none font-mono text-3xl font-bold leading-none opacity-20 ${c.letter}`} aria-hidden="true">
                      {letter}
                    </span>
                  </div>
                  <p className="text-muted m-0 font-mono text-xs">{type}</p>
                  <p className="text-secondary m-0 text-sm leading-relaxed">{context}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {tags.map((tag) => (
                      <span key={tag} className={`rounded-md px-2 py-0.5 font-mono text-xs ${c.tag}`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

type PillColor = "accent" | "blue" | "purple";

interface Tech {
  abbr: string;
  label: string;
}

interface TechGroup {
  color: PillColor;
  label: string;
  items: Tech[];
}

const pillColors: Record<PillColor, { dot: string; badge: string; text: string }> = {
  accent: { dot: "bg-accent", badge: "bg-accent/14 text-accent", text: "text-foreground" },
  blue: { dot: "bg-blue", badge: "bg-blue/14 text-blue", text: "text-foreground" },
  purple: { dot: "bg-purple", badge: "bg-purple/14 text-purple", text: "text-foreground" },
};

const groups: TechGroup[] = [
  {
    color: "accent",
    label: "Au quotidien",
    items: [
      { abbr: "Jv", label: "Java" },
      { abbr: "Sb", label: "Spring Boot" },
      { abbr: "Re", label: "React" },
      { abbr: "Pg", label: "PostgreSQL" },
      { abbr: "Gt", label: "Git" },
    ],
  },
  {
    color: "blue",
    label: "À l'aise",
    items: [
      { abbr: "Ng", label: "Angular" },
      { abbr: "Vu", label: "Vue.js" },
      { abbr: "Py", label: "Python" },
      { abbr: "Dj", label: "Django" },
      { abbr: "Fa", label: "FastAPI" },
      { abbr: "Ju", label: "JUnit" },
      { abbr: "Pt", label: "Pytest" },
    ],
  },
  {
    color: "purple",
    label: "Déjà utilisé",
    items: [
      { abbr: "Ns", label: "NestJS" },
      { abbr: "To", label: "TypeORM" },
      { abbr: "Rn", label: "React Native" },
    ],
  },
];

export default function Tools() {
  return (
    <section id="outils" className="border-border flex flex-col gap-12 border-t py-24">
      {/* Section header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-blue font-mono text-sm">02</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">
            Mes outils
          </h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Ce que j&apos;utilise au quotidien, ce que je maîtrise et ce que j&apos;ai déjà pratiqué
          en projet.
        </p>
      </div>

      {/* Content row */}
      <div className="flex flex-wrap items-stretch gap-8">
        {/* Terminal card */}
        <div className="border-surface-3 bg-surface min-w-0 flex-[1_1_23.75rem] overflow-hidden rounded-[1.25rem] border">
          {/* Traffic-light title bar */}
          <div className="border-surface-3 flex items-center gap-2 border-b px-4.5 py-3.5">
            <span className="bg-orange size-2.5 rounded-full" />
            <span className="bg-yellow size-2.5 rounded-full" />
            <span className="bg-accent size-2.5 rounded-full" />
            <span className="text-muted ml-2.5 font-mono text-xs">~/portfolio — zsh</span>
          </div>

          {/* Code area */}
          <pre className="text-foreground m-0 px-6 py-7 font-mono text-sm leading-[1.75] whitespace-pre-wrap">
            <span className="text-accent">elinor@lille</span>
            <span className="text-muted">:~$ </span>
            {"cat profil.json\n"}
            {"{\n"}
            {"  "}
            <span className="text-blue">&quot;nom&quot;</span>
            {": "}
            <span className="text-yellow">&quot;Elinor Tchamo&quot;</span>
            {",\n"}
            {"  "}
            <span className="text-blue">&quot;rôle&quot;</span>
            {": "}
            <span className="text-yellow">&quot;Ingénieur Full Stack&quot;</span>
            {",\n"}
            {"  "}
            <span className="text-blue">&quot;en_ce_moment&quot;</span>
            {": "}
            <span className="text-yellow">&quot;Société Générale&quot;</span>
            {",\n"}
            {"  "}
            <span className="text-blue">&quot;école&quot;</span>
            {": "}
            <span className="text-yellow">&quot;Epitech Lille&quot;</span>
            {",\n"}
            {"  "}
            <span className="text-blue">&quot;focus&quot;</span>
            {": [\n"}
            {"    "}
            <span className="text-purple">&quot;back-end Java&quot;</span>
            {",\n"}
            {"    "}
            <span className="text-purple">&quot;front React&quot;</span>
            {",\n"}
            {"    "}
            <span className="text-purple">&quot;migrations&quot;</span>
            {"\n"}
            {"  ]\n"}
            {"}\n"}
            <span className="text-accent">elinor@lille</span>
            <span className="text-muted">:~$ </span>
            <span
              aria-hidden="true"
              className="bg-accent animate-blink -mb-0.5 inline-block h-[1.0625rem] w-2"
            />
          </pre>
        </div>

        {/* Tech groups */}
        <div className="flex min-w-0 flex-[1_1_32.5rem] flex-col gap-7">
          {groups.map(({ color, label, items }) => {
            const c = pillColors[color];
            return (
              <div key={label} className="flex flex-col gap-3.5">
                {/* Group label */}
                <div className="text-foreground flex items-center gap-2.5 font-mono text-[0.8125rem]">
                  <span className={`size-2.5 rounded-[0.1875rem] ${c.dot}`} />
                  {label}
                </div>

                {/* Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {items.map(({ abbr, label: name }) => (
                    <span
                      key={name}
                      className="border-surface-3 bg-surface inline-flex items-center gap-2.5 rounded-xl border py-2 pr-3.5 pl-2 text-sm font-medium"
                    >
                      <span
                        className={`inline-flex size-7.5 items-center justify-center rounded-lg font-mono text-xs ${c.badge}`}
                      >
                        {abbr}
                      </span>
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

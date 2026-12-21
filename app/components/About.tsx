export default function About() {
  return (
    <section id="apropos" className="border-border flex flex-col gap-12 border-t py-28">
      {/* Section header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-accent font-mono text-sm">01</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">
            Qui suis-je
          </h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Du frontend au cloud, en passant par l&apos;IA : je construis des systèmes pensés pour
          durer.
        </p>
      </div>

      {/* Bio */}
      <div className="flex max-w-3xl flex-col gap-5">
        <p className="text-foreground text-xl leading-relaxed font-medium">
          je suis tchamo elinor, ingénieur en informatique — je conçois et dev des solutions depuis assez longtemps.
        </p>
        <p className="text-foreground text-xl leading-relaxed font-medium">
          j&apos;aime apprendre, découvrir et créer de nouveaux systèmes - du{" "}
          <span className="text-accent">dev</span> au{" "}
          <span className="text-blue">cloud</span>, en passant par de l&apos;
          <span className="text-purple">IA</span>.
        </p>
        <p className="text-secondary text-lg leading-relaxed">
          j&apos;ai un background assez solide qui me permet de créer des{" "}
          <strong className="text-foreground font-semibold">systèmes évolutifs et résilients</strong>.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {["architecture logicielle", "conception", "développement", "ci/cd", "bases de données", "cloud", "agents IA"].map((skill) => (
            <span key={skill} className="bg-surface-2 text-secondary rounded-lg border border-(--color-border) px-3 py-1.5 font-mono text-xs">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

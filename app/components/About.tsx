export default function About() {
  return (
    <section id="apropos" className="border-border flex flex-col gap-12 border-t py-28">
      {/* Section header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-accent font-mono text-sm">01</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">Qui suis-je</h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Du frontend au cloud, en passant par l&apos;IA : je construis des systèmes pensés pour durer.
        </p>
      </div>

      {/* Bio */}
      <p className="text-secondary max-w-3xl text-lg text-justify leading-relaxed">
        Je suis passionnée par l&apos;apprentissage et la création — du développement au cloud, en
        passant par l&apos;IA et les agents.{" "}
        <strong className="text-foreground font-semibold">
          Avec un background couvrant l&apos;architecture logicielle, la conception, le dev full
          stack, le CI/CD, les bases de données, le cloud et les agents IA
        </strong>
        , je conçois des systèmes évolutifs et résilients.
      </p>
    </section>
  );
}

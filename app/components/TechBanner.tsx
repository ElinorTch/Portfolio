const techs = [
  "Java",
  "Spring Boot",
  "React",
  "PostgreSQL",
  "API REST",
  "Agile",
  "Jira",
  "Git",
  "Docker",
  "AWS",
];

function TechItems() {
  return (
    <div className="flex gap-5">
      {techs.map((tech) => (
        <span key={tech} className="flex shrink-0 items-center gap-5">
          <span>{tech}</span>
          <span aria-hidden="true" className="text-accent">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function TechBanner() {
  return (
    <div className="overflow-hidden py-5">
      <div className="rotate-[-1.2deg] border-y border-accent/20 bg-accent/8 py-4">
        <div className="flex animate-marquee items-center whitespace-nowrap font-semibold text-[1.1rem] tracking-[-0.01em]">
          {/* Duplicate content for seamless loop */}
          <TechItems />
          <TechItems />
        </div>
      </div>
    </div>
  );
}

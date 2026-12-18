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
      <div className="border-accent/20 bg-accent/8 rotate-[-1.2deg] border-y py-4">
        <div className="animate-marquee flex items-center text-[1.1rem] font-semibold tracking-[-0.01em] whitespace-nowrap">
          {/* Duplicate content for seamless loop */}
          <TechItems />
          <TechItems />
        </div>
      </div>
    </div>
  );
}

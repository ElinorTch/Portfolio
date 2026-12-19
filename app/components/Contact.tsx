import { ArrowRight, Receive } from "iconsax-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/ElinorTch" },
  { label: "GitLab", href: "https://gitlab.com/ElinorTch" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/elinor-tchamo" },
];

export default function Contact() {
  return (
    <section id="contact" className="border-border flex flex-col gap-12 border-t py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-yellow font-mono text-sm">05</span>
          <h2 className="m-0 text-5xl leading-[1.1] font-semibold tracking-[-0.02em]">
            Contact
          </h2>
        </div>
        <p className="text-muted m-0 max-w-115">
          Une opportunité, une idée de projet ou juste une question ? Je lis tous mes messages.
        </p>
      </div>

      <div className="flex flex-wrap items-stretch gap-5">
        {/* Email card */}
        <div className="border-surface-3 bg-surface flex min-w-0 flex-[1_1_28rem] flex-col gap-6 rounded-[1.25rem] border p-8">
          <div>
            <p className="text-muted mb-2 font-mono text-xs">email</p>
            <a
              href="mailto:tchamoelii@gmail.com"
              className="text-foreground hover:text-accent break-all text-2xl font-semibold no-underline transition-colors"
            >
              tchamoelii@gmail.com
            </a>
          </div>
          <a
            href="mailto:tchamoelii@gmail.com"
            className="text-accent inline-flex items-center gap-2 font-mono text-sm no-underline transition-all hover:gap-3"
          >
            Envoyer un e-mail
            <ArrowRight size={15} color="currentColor" aria-hidden="true" />
          </a>
        </div>

        {/* CV + social */}
        <div className="flex min-w-0 flex-[1_1_18rem] flex-col gap-5">
          {/* CV download */}
          <div
            id="cv"
            className="border-surface-3 bg-surface flex flex-col gap-3 rounded-[1.25rem] border p-6"
          >
            <p className="text-muted m-0 font-mono text-xs">curriculum vitae</p>
            <a
              href="/cv.pdf"
              download
              className="border-border-hover text-foreground hover:border-muted inline-flex min-h-11 items-center gap-2 self-start rounded-full border px-5 py-2.5 text-sm font-medium no-underline transition-colors"
            >
              <Receive size={15} color="currentColor" aria-hidden="true" />
              Télécharger mon CV
            </a>
          </div>

          {/* Social links */}
          <div className="border-surface-3 bg-surface flex flex-1 flex-col gap-3 rounded-[1.25rem] border p-6">
            <p className="text-muted m-0 font-mono text-xs">liens</p>
            <div className="flex flex-col gap-2.5">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-foreground flex items-center gap-2 font-mono text-sm no-underline transition-colors"
                >
                  <span className="text-muted">↗</span>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

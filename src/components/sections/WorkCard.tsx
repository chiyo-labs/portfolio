import type { Work } from "@/types/work";
import { Badge } from "@/components/ui/Badge";

export function WorkCard({ work, index }: { work: Work; index: number }) {
  const hasLinks = work.links.demo || work.links.github;

  const flowSteps = [
    {
      key: "background",
      label: "課題",
      borderClassName: "border-accent-dark",
      dotClassName: "bg-accent-dark",
      text: work.background,
    },
    {
      key: "motivation",
      label: "なぜ作ったか",
      borderClassName: "border-primary",
      dotClassName: "bg-primary",
      text: work.motivation,
    },
    {
      key: "solution",
      label: "どう解決したか",
      borderClassName: "border-primary-dark",
      dotClassName: "bg-primary-dark",
      text: work.solution,
    },
    ...(work.future
      ? [
          {
            key: "future",
            label: "今後の展望",
            borderClassName: "border-accent-dark",
            dotClassName: "bg-accent-dark",
            text: work.future,
          },
        ]
      : []),
  ];

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-background shadow-sm">
      <div className="flex flex-col gap-6 p-6 sm:gap-7 sm:p-8">
        <header>
          <span className="text-sm font-semibold text-accent-dark">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">{work.name}</h3>
          <p className="mt-2 text-base font-medium text-foreground sm:text-lg">{work.tagline}</p>
        </header>

        <div className="flex flex-col gap-5 sm:gap-6">
          {flowSteps.map((step) => (
            <div key={step.key} className={`border-l-[3px] ${step.borderClassName} pl-4`}>
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-primary-dark uppercase sm:text-[13px]">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${step.dotClassName}`} />
                {step.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted sm:text-base sm:leading-[1.8]">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="border-l-[3px] border-primary-light pl-4">
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-primary-dark uppercase sm:text-[13px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            使用技術
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {work.techStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-foreground-muted">
            <span className="font-semibold text-foreground">担当範囲：</span>
            {work.role}
          </p>

          {hasLinks && (
            <div className="flex flex-wrap gap-3 sm:shrink-0">
              {work.links.github && (
                <a
                  href={work.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent-dark hover:text-accent-dark"
                >
                  GitHub
                </a>
              )}
              {work.links.demo && (
                <a
                  href={work.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary"
                >
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

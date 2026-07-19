import { otherWorks } from "@/data/works";
import { Badge } from "@/components/ui/Badge";

export function OtherWorks() {
  return (
    <div className="mt-16">
      <h3 className="mb-6 text-sm font-semibold tracking-widest text-primary-dark uppercase">
        Other Works
      </h3>
      <div className="grid gap-5 sm:grid-cols-3">
        {otherWorks.map((work) => (
          <div
            key={work.slug}
            className="rounded-2xl border border-border bg-background p-6 shadow-sm"
          >
            <h4 className="mb-2 text-base font-bold text-foreground">{work.name}</h4>
            <p className="mb-4 text-sm leading-relaxed text-foreground-muted">
              {work.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {work.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

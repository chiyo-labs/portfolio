export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 flex flex-col items-start gap-3">
      <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-primary-dark uppercase">
        <span className="h-px w-6 bg-accent" aria-hidden />
        {eyebrow}
      </span>
      <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-foreground-muted">
          {description}
        </p>
      )}
    </div>
  );
}

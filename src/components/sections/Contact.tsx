import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactServices, githubUrl } from "@/data/contact";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 bg-surface py-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="お問い合わせ"
          description="ご相談・ご依頼は、各サービスよりお気軽にご連絡ください。"
        />

        <div className="rounded-3xl border border-border bg-background p-8 sm:p-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {contactServices.map((service) => (
              <a
                key={service.name}
                href={service.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-2xl border border-border bg-surface px-6 py-8 text-center text-base font-bold text-foreground transition-colors hover:border-primary hover:bg-primary-light hover:text-primary-dark"
              >
                {service.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-foreground-muted">
          <span>制作実績・コードを見る：</span>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary-dark transition-colors hover:text-primary"
          >
            GitHub
          </a>
        </div>
      </Container>
    </section>
  );
}

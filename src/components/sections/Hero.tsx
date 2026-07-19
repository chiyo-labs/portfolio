import { Container } from "@/components/ui/Container";
import { ProfileIllustration } from "@/components/ui/ProfileIllustration";

export function Hero() {
  return (
    <section id="top" className="scroll-mt-16 bg-background pt-20 pb-24 sm:pt-28 sm:pb-32">
      <Container>
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-16">
          <div className="max-w-xl text-center md:max-w-2xl md:text-left">
            <p className="mb-4 text-sm font-semibold tracking-widest text-primary-dark uppercase">
              Nurse × AI / Web Developer
            </p>
            <h1 className="text-3xl leading-snug font-bold text-foreground sm:text-4xl sm:leading-snug lg:text-5xl">
              現場の「困った」を、
              <br />
              仕組みに変える。
            </h1>
            <p className="mt-6 text-base leading-relaxed text-foreground-muted">
              医療・介護現場での実務経験を活かし、AI・Web開発を学びながら、実務で役立つツールを目指して個人開発に取り組んでいます。
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <a
                href="#works"
                className="inline-flex items-center justify-center rounded-full bg-primary-dark px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary"
              >
                制作実績を見る
              </a>
              {/* Contact セクションを一時非表示にしているため、お問い合わせボタンも非表示。再表示時にコメントを解除
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-8 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent-dark hover:text-accent-dark"
              >
                お問い合わせ
              </a>
              */}
            </div>
          </div>

          <ProfileIllustration className="w-36 shrink-0 sm:w-40 md:w-48" />
        </div>
      </Container>
    </section>
  );
}

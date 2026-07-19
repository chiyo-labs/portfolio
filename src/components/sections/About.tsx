import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 bg-surface py-24">
      <Container>
        <SectionHeading eyebrow="About" title="看護師から、AI・Web開発へ" />

        <div className="max-w-2xl space-y-6 text-base leading-relaxed text-foreground-muted">
          <p>活動名「Haru」。</p>
          <p>
            看護師として、病棟・訪問看護・介護施設・施設内訪問看護など、さまざまな現場で勤務してきました。
          </p>
          <p>
            臨床の現場では、記録や情報共有、引き継ぎなど、日々の業務の中で「もっと効率化できないだろうか」と感じる場面が数多くありました。
          </p>
          <p>
            そうした経験から、自分自身で課題を解決できる力を身につけたいと考え、AI・Web開発の学習を始めました。
          </p>
          <p>
            現在はNext.js・TypeScriptを中心に学びながら、現場で役立つツールを目指して個人開発に取り組んでいます。
          </p>
        </div>
      </Container>
    </section>
  );
}

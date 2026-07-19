import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STYLE_POINTS = [
  {
    title: "現場発想の要件整理",
    description:
      "表面的な要望だけでなく、その背景にある業務フローや困りごとを掘り下げてから設計します。",
  },
  {
    title: "AI駆動開発（Claude Code活用）",
    description:
      "要件定義から実装・ドキュメント作成までAIを活用し、スピードと品質の両立を図ります。",
  },
  {
    title: "運用・引き継ぎまで見据えた設計",
    description:
      "納品して終わりではなく、権限管理や引き継ぎ事項を明確にすることを重視しています。",
  },
  {
    title: "非エンジニアとの対話を重視",
    description:
      "医療・介護現場や副業クライアントなど、非エンジニアの相手にもわかりやすく伝えることを大切にしています。",
  },
] as const;

export function DevelopmentStyle() {
  return (
    <section id="style" className="scroll-mt-16 bg-background py-24">
      <Container>
        <SectionHeading eyebrow="Development Style" title="開発の進め方" />

        <div className="grid gap-6 sm:grid-cols-2">
          {STYLE_POINTS.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <div className="mb-3 h-1 w-8 rounded-full bg-accent" aria-hidden />
              <h3 className="mb-2 text-base font-bold text-foreground">{point.title}</h3>
              <p className="text-sm leading-relaxed text-foreground-muted">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

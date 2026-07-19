import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

const SKILL_GROUPS = [
  {
    title: "開発",
    description: "Webアプリケーションの設計・実装。",
    items: ["Next.js", "App Router", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    title: "AI活用",
    description: "要件整理・実装・ドキュメント作成にAIを活用したAI駆動開発。",
    items: ["Claude Code", "Claude API"],
  },
  {
    title: "外部サービス連携",
    description: "案件に応じて、通知・DB・自動化系のサービスと連携。",
    items: ["Supabase", "LINE Messaging API", "Slack API", "Google Sheets API", "Vercel"],
  },
  {
    title: "現場理解",
    description: "医療・介護現場での実務経験に基づく、業務フローの理解とヒアリング力。",
    items: ["業務フロー整理", "現場ヒアリング", "課題の言語化"],
  },
] as const;

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-surface py-24">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="スキル"
          description="技術単体ではなく、現場の課題をどう解決できるかという観点で整理しています。"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <h3 className="mb-2 text-base font-bold text-foreground">{group.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-foreground-muted">
                {group.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

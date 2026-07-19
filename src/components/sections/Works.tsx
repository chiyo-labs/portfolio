import { works } from "@/data/works";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkCard } from "@/components/sections/WorkCard";
import { OtherWorks } from "@/components/sections/OtherWorks";

export function Works() {
  return (
    <section id="works" className="scroll-mt-16 bg-background py-24">
      <Container>
        <SectionHeading
          eyebrow="Works"
          title="制作実績"
          description="医療・介護現場での経験や、日々の業務改善の視点を起点に開発したツール・システムです。"
        />

        <div className="flex flex-col gap-8">
          {works.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index} />
          ))}
        </div>

        <OtherWorks />
      </Container>
    </section>
  );
}

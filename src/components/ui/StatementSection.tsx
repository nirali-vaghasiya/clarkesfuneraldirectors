// src/components/ui/StatementSection.tsx
import { Container } from "@/components/ui/Container";
import { Ornament } from "@/components/ui/Ornament";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LEAD } from "@/lib/typography";

export function StatementSection({ title, text, tone = "tint" }: { title: string; text: string; tone?: "tint" | "plain" }) {
  return (
    <section className={`py-14 text-center lg:py-24 ${tone === "tint" ? "bg-linear-to-br from-tint via-bg-alt to-tint" : "bg-bg"}`}>
      <Container>
        {title && <SectionHeading title={title} />}
        <p className={`mx-auto mt-8 max-w-4xl ${LEAD} text-ink-dark`}>{text}</p>
        <Ornament className="mt-8 justify-center" />
      </Container>
    </section>
  );
}

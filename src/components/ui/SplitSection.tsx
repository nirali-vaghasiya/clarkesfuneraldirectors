// src/components/ui/SplitSection.tsx
import { Container } from "@/components/ui/Container";
import { Ornament } from "@/components/ui/Ornament";
import { BODY, H2 } from "@/lib/typography";

const TONES = {
  tint: "bg-linear-to-br from-tint via-bg-alt to-tint",
  plain: "bg-bg",
  // For sections placed on a parent that already has a background
  none: "",
};

interface SplitSectionProps {
  title: string;
  // Text or actions shown under the heading
  lead?: React.ReactNode;
  tone?: keyof typeof TONES;
  children: React.ReactNode;
}

export function SplitSection({ title, lead, tone = "plain", children }: SplitSectionProps) {
  return (
    <section className={`py-14 lg:py-24 ${TONES[tone]}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* The heading stays in view while the text scrolls past */}
          <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            {title && (
              <>
                <h2 className={`${H2} text-ink-dark`}>{title}</h2>
                <Ornament className="mt-5" />
              </>
            )}
            {lead && <div className={`mt-6 ${BODY} text-muted`}>{lead}</div>}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}

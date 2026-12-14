// src/components/costs/Benefits.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { SplitSection } from "@/components/ui/SplitSection";
import type { CostsContent } from "@/types/costs";

export function Benefits({ benefits }: { benefits: CostsContent["benefits"] }) {
  const { title, paragraphs, link } = benefits;

  return (
    <SplitSection title={title}>
      <Paragraphs items={paragraphs} className="lg:text-lg lg:leading-9" />
      <ButtonLink href={link.href} external className="mt-8 max-w-full">
        <span className="min-w-0 break-words">{link.label}</span>
      </ButtonLink>
    </SplitSection>
  );
}

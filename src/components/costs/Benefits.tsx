// src/components/costs/Benefits.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { SplitSection } from "@/components/ui/SplitSection";
import type { BenefitsContent } from "@/types/costs";

export function Benefits({ benefits }: { benefits: BenefitsContent }) {
  const { title, paragraphs, link } = benefits;

  return (
    <SplitSection title={title}>
      <Paragraphs items={paragraphs} />
      {link && (
        <ButtonLink href={link.href} external className="mt-8 max-w-full">
          <span className="min-w-0 break-words">{link.label}</span>
        </ButtonLink>
      )}
    </SplitSection>
  );
}

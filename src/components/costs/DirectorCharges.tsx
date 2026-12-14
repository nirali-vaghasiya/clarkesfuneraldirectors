// src/components/costs/DirectorCharges.tsx
import { NumberedSteps } from "@/components/ui/NumberedSteps";
import { SplitSection } from "@/components/ui/SplitSection";
import type { CostsContent } from "@/types/costs";
import { BODY, LEAD } from "@/lib/typography";

export function DirectorCharges({ charges }: { charges: CostsContent["charges"] }) {
  const { title, lead, items, wake, price } = charges;

  return (
    <SplitSection
      title={title}
      lead={
        <>
          <p>{lead}</p>
          {/* The starting price is what families look for, so it stands apart */}
          <p className={`mt-8 rounded-3xl bg-primary-alt px-5 py-8 text-center ${LEAD} text-bg shadow-md sm:px-8`}>{price}</p>
        </>
      }
    >
      <NumberedSteps items={items} />
      <p className={`mt-10 rounded-3xl bg-bg-alt px-5 py-7 ${BODY} text-muted sm:px-8 lg:mt-12`}>{wake}</p>
    </SplitSection>
  );
}

// src/components/costs/BenefitsSkeleton.tsx
import { SplitSectionSkeleton } from "@/components/ui/SplitSectionSkeleton";

export function BenefitsSkeleton() {
  return (
    <div role="status" aria-label="Loading benefits">
      <SplitSectionSkeleton />
    </div>
  );
}

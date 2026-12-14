// src/components/costs/CreditUnionSkeleton.tsx
import { SplitSectionSkeleton } from "@/components/ui/SplitSectionSkeleton";

export function CreditUnionSkeleton() {
  return (
    <div role="status" aria-label="Loading credit union benefits">
      <SplitSectionSkeleton />
    </div>
  );
}

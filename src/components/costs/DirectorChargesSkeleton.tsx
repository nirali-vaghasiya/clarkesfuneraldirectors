// src/components/costs/DirectorChargesSkeleton.tsx
import { SplitSectionSkeleton } from "@/components/ui/SplitSectionSkeleton";

export function DirectorChargesSkeleton() {
  return (
    <div role="status" aria-label="Loading funeral director charges">
      <SplitSectionSkeleton />
    </div>
  );
}

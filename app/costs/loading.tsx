// app/costs/loading.tsx
import { BenefitsSkeleton } from "@/components/costs/BenefitsSkeleton";
import { CreditUnionSkeleton } from "@/components/costs/CreditUnionSkeleton";
import { DirectorChargesSkeleton } from "@/components/costs/DirectorChargesSkeleton";
import { DisbursementsSkeleton } from "@/components/costs/DisbursementsSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <DirectorChargesSkeleton />
      <DisbursementsSkeleton />
      <BenefitsSkeleton />
      <CreditUnionSkeleton />
    </main>
  );
}

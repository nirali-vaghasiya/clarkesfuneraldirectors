// app/our-services/loading.tsx
import { SplitSectionSkeleton } from "@/components/ui/SplitSectionSkeleton";
import { ServiceListSkeleton } from "@/components/services/ServiceListSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <ServiceListSkeleton />
      <SplitSectionSkeleton />
    </main>
  );
}

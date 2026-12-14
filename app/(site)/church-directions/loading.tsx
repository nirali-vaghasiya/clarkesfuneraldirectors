// app/church-directions/loading.tsx
import { MapCardSectionSkeleton } from "@/components/ui/MapCardSectionSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <MapCardSectionSkeleton />
    </main>
  );
}

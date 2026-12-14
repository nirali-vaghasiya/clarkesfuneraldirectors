// app/coffin-selection/loading.tsx
import { GallerySectionSkeleton } from "@/components/ui/GallerySectionSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <GallerySectionSkeleton />
    </main>
  );
}

// app/about/loading.tsx
import { AboutHistorySkeleton } from "@/components/about/AboutHistorySkeleton";
import { AboutIntroSkeleton } from "@/components/about/AboutIntroSkeleton";
import { AboutServiceRoomSkeleton } from "@/components/about/AboutServiceRoomSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";
import { PhotoStorySectionSkeleton } from "@/components/ui/PhotoStorySectionSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <AboutIntroSkeleton />
      <AboutHistorySkeleton />
      <PhotoStorySectionSkeleton />
      <AboutServiceRoomSkeleton />
    </main>
  );
}

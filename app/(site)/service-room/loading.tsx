// app/service-room/loading.tsx
import { MediaTextSkeleton } from "@/components/ui/MediaTextSkeleton";
import { StatementSectionSkeleton } from "@/components/ui/StatementSectionSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <StatementSectionSkeleton />
      <MediaTextSkeleton />
    </main>
  );
}

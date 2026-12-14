// app/history/loading.tsx
import { CollageStorySectionSkeleton } from "@/components/ui/CollageStorySectionSkeleton";
import { StatementSectionSkeleton } from "@/components/ui/StatementSectionSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <CollageStorySectionSkeleton />
      <StatementSectionSkeleton />
    </main>
  );
}

// app/funeral-home/loading.tsx
import { MediaTextSkeleton } from "@/components/ui/MediaTextSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <MediaTextSkeleton />
      <MediaTextSkeleton />
    </main>
  );
}

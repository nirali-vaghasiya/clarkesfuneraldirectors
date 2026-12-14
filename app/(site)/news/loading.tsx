// app/news/loading.tsx
import { PostGridSkeleton } from "@/components/ui/PostGridSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <PostGridSkeleton />
    </main>
  );
}

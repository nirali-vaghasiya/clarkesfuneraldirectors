// app/[slug]/loading.tsx
import { PostArticleSkeleton } from "@/components/news/PostArticleSkeleton";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";

export default function Loading() {
  return (
    <main>
      <SubHeroSkeleton />
      <PostArticleSkeleton />
    </main>
  );
}

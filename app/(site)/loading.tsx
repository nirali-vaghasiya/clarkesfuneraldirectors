// app/loading.tsx
import { HomeHeritageSkeleton } from "@/components/home/HomeHeritageSkeleton";
import { HomeHeroSkeleton } from "@/components/home/HomeHeroSkeleton";
import { HomeServicesSkeleton } from "@/components/home/HomeServicesSkeleton";

export default function Loading() {
  return (
    <main>
      <HomeHeroSkeleton />
      <HomeHeritageSkeleton />
      <HomeServicesSkeleton />
    </main>
  );
}

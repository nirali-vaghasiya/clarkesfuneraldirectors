// app/loading.tsx
import { HomeChurchesSkeleton } from "@/components/home/HomeChurchesSkeleton";
import { HomeFuneralHomeSkeleton } from "@/components/home/HomeFuneralHomeSkeleton";
import { HomeHeritageSkeleton } from "@/components/home/HomeHeritageSkeleton";
import { HomeHeroSkeleton } from "@/components/home/HomeHeroSkeleton";
import { HomeServicesSkeleton } from "@/components/home/HomeServicesSkeleton";

export default function Loading() {
  return (
    <main>
      <HomeHeroSkeleton />
      <HomeHeritageSkeleton />
      <HomeServicesSkeleton />
      <HomeFuneralHomeSkeleton />
      <HomeChurchesSkeleton />
    </main>
  );
}

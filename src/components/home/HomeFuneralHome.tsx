// src/components/home/HomeFuneralHome.tsx
import { PhotoStorySection } from "@/components/ui/PhotoStorySection";
import type { HomeContent } from "@/types/home";

export function HomeFuneralHome({ funeralHome }: { funeralHome: HomeContent["funeralHome"] }) {
  return <PhotoStorySection {...funeralHome} />;
}

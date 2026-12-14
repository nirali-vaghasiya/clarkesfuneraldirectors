// src/types/coffins.ts
import type { GalleryItem } from "@/types/gallery";
import type { ContentImage } from "@/types/home";

// A missing section means WordPress has no data for it, so it is not shown
export interface CoffinContent {
  seoTitle: string;
  hero?: { title: string; text: string; image?: ContentImage };
  items: GalleryItem[];
  note: string;
}

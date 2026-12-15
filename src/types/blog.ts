// src/types/blog.ts
import type { ContentImage } from "@/types/home";

// A missing banner means WordPress has no data for it, so it is not shown
export interface BlogContent {
  seoTitle: string;
  hero?: { title: string; text: string; image?: ContentImage };
}

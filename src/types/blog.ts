// src/types/blog.ts
import type { ContentImage } from "@/types/home";

export interface BlogContent {
  seoTitle: string;
  hero: {
    title: string;
    image: ContentImage;
  };
}

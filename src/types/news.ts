// src/types/news.ts
import type { ContentImage } from "@/types/home";

// The few facts needed to link to a post
export interface PostSummary {
  slug: string;
  title: string;
  date: string;
  tags: number[];
  isAudio: boolean;
  image?: ContentImage;
}

export interface Post extends PostSummary {
  link: string;
  author: string;
  categories: string[];
  tagNames: string[];
  excerpt: string;
  audioSrc?: string;
  videoSrc?: string;
  html: string;
}

export interface NewsPageContent {
  seoTitle: string;
  hero: { title: string; text?: string; image: ContentImage };
}

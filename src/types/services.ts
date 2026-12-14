// src/types/services.ts
import type { ContentImage } from "@/types/home";

export interface QuestionItem {
  question: string;
  paragraphs: string[];
}

export interface ServicesContent {
  seoTitle: string;
  hero: { title: string; image: ContentImage };
  serviceList: { title: string; items: string[]; note: string; image: ContentImage };
  planned: { title: string; intro: string; questions: QuestionItem[] };
}

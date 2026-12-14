// src/types/services.ts
import type { ContentImage } from "@/types/home";

export interface QuestionItem {
  question: string;
  paragraphs: string[];
}

export interface ServiceListContent {
  title: string;
  items: string[];
  note: string;
  image?: ContentImage;
}

export interface PlannedContent {
  title: string;
  intro: string;
  questions: QuestionItem[];
}

// A missing section means WordPress has no data for it, so it is not shown
export interface ServicesContent {
  seoTitle: string;
  hero?: { title: string; text: string; image?: ContentImage };
  serviceList?: ServiceListContent;
  planned?: PlannedContent;
}

// src/types/story.ts
import type { ContentImage } from "@/types/home";

export interface StoryBlock {
  title: string;
  text: string;
  image: ContentImage;
}

export interface SubHeroContent {
  title: string;
  image: ContentImage;
}

export interface FuneralHomeContent {
  seoTitle: string;
  hero: SubHeroContent;
  blocks: StoryBlock[];
}

export interface HistoryContent {
  seoTitle: string;
  hero: SubHeroContent;
  storyTitle: string;
  paragraphs: string[];
  images: ContentImage[];
  closingTitle: string;
  closing: string;
}

export interface ServiceRoomContent {
  seoTitle: string;
  hero: SubHeroContent;
  statementTitle: string;
  statement: string;
  detailsTitle: string;
  paragraphs: string[];
  image: ContentImage;
}

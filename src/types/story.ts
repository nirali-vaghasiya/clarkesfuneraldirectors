// src/types/story.ts
// What the Funeral Home, History and Service Room pages show
import type { ContentImage } from "@/types/home";

export interface StoryBlock {
  title: string;
  paragraphs: string[];
  image?: ContentImage;
}

export interface SubHeroContent {
  title: string;
  text?: string;
  image?: ContentImage;
}

export interface Statement {
  title: string;
  text: string;
}

interface StoryPage {
  seoTitle: string;
  hero?: SubHeroContent;
}

export interface FuneralHomeContent extends StoryPage {
  blocks: StoryBlock[];
}

export interface HistoryContent extends StoryPage {
  story?: { title: string; paragraphs: string[]; images: ContentImage[] };
  closing?: Statement;
}

export interface ServiceRoomContent extends StoryPage {
  memory?: Statement;
  services?: StoryBlock;
}

// src/types/about.ts
import type { ContentImage } from "@/types/home";
import type { LinkItem } from "@/types/site";

export interface AboutSection {
  title: string;
  paragraphs: string[];
}

export interface AboutContent {
  seoTitle: string;
  hero: { title: string; text: string; image: ContentImage };
  intro: AboutSection & { image: ContentImage };
  accreditation: { text: string; link: LinkItem; logo: ContentImage };
  history: AboutSection & { images: ContentImage[] };
  funeralHome: AboutSection & { images: ContentImage[] };
  serviceRoom: AboutSection;
}

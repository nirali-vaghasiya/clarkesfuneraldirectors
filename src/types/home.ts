// src/types/home.ts
import type { LinkItem } from "@/types/site";

export interface ContentImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ServiceSummary {
  title: string;
  text: string;
  link?: LinkItem;
  image?: ContentImage;
}

export interface HomeHeroContent {
  title: string;
  eyebrow: string;
  subtitle: string;
  image?: ContentImage;
  primaryLink?: LinkItem;
  secondaryLink?: LinkItem;
}

export interface HomeHeritageContent {
  eyebrow: string;
  title: string;
  text: string;
  milestones: { year: string; text: string }[];
  image?: ContentImage;
  link?: LinkItem;
}

export interface HomeServicesContent {
  eyebrow: string;
  title: string;
  cards: ServiceSummary[];
}

// A missing section means WordPress has no data for it, so it is not shown
export interface HomeContent {
  seoTitle: string;
  hero?: HomeHeroContent;
  ribbon: string[];
  heritage?: HomeHeritageContent;
  services?: HomeServicesContent;
}

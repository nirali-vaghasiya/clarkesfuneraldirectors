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
  link: LinkItem;
  image: ContentImage;
}

export interface HomeContent {
  seoTitle: string;
  hero: {
    title: string;
    eyebrow: string;
    subtitle: string;
    image: ContentImage;
    primaryLink: LinkItem;
    secondaryLink: LinkItem;
  };
  heritage: {
    eyebrow: string;
    title: string;
    text: string;
    milestones: { year: string; text: string }[];
    image: ContentImage;
    link: LinkItem;
  };
  servicesHeading: { eyebrow: string; title: string };
  services: ServiceSummary[];
  serviceList: { items: string[] };
  churches: { eyebrow: string; title: string; moreLabel: string; items: LinkItem[] };
  funeralHome: { eyebrow: string; title: string; paragraphs: string[]; images: ContentImage[]; link: LinkItem };
}

// src/types/costs.ts
import type { ContentImage } from "@/types/home";
import type { LinkItem } from "@/types/site";

export interface Appointment {
  text: string;
  phone: string;
}

export interface CostsContent {
  seoTitle: string;
  hero: { title: string; text: string; image: ContentImage };
  charges: { title: string; lead: string; items: string[]; wake: string; price: string };
  disbursements: { title: string; text: string; items: string[]; appointment: Appointment };
  benefits: { title: string; paragraphs: string[]; link: LinkItem };
  creditUnion: {
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefitsIntro: string;
    benefits: string[];
    // The footnote mark sits after the first benefit, as on the live page
    footnote: LinkItem;
    benefitsNote: string;
    applyTitle: string;
    applyText: string;
    link: LinkItem;
  };
}

// src/types/costs.ts
import type { ContentImage } from "@/types/home";
import type { LinkItem } from "@/types/site";

export interface Appointment {
  text: string;
  phone: string;
}

export interface ChargesContent {
  title: string;
  lead: string;
  items: string[];
  wake: string;
  price: string;
}

export interface DisbursementsContent {
  title: string;
  text: string;
  items: string[];
  appointment: Appointment;
}

export interface BenefitsContent {
  title: string;
  paragraphs: string[];
  link?: LinkItem;
}

export interface CreditUnionContent {
  title: string;
  subtitle: string;
  benefitsTitle: string;
  benefitsIntro: string;
  benefits: string[];
  // The footnote mark sits after the first benefit, as on the live page
  footnote?: LinkItem;
  benefitsNote: string;
  applyTitle: string;
  applyText: string;
  link?: LinkItem;
}

// A missing section means WordPress has no data for it, so it is not shown
export interface CostsContent {
  seoTitle: string;
  hero?: { title: string; text: string; image?: ContentImage };
  charges?: ChargesContent;
  disbursements?: DisbursementsContent;
  benefits?: BenefitsContent;
  creditUnion?: CreditUnionContent;
}

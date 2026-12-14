// src/types/contact.ts
import type { ContentImage } from "@/types/home";

export interface ContactContent {
  seoTitle: string;
  hero: { title: string; image: ContentImage };
  title: string;
  subtitle: string;
  addressLabel: string;
  phoneLabel: string;
  phonePrefix: string;
  map: { latitude: number; longitude: number; zoom?: number };
}

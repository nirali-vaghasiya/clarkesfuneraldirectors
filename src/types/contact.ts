// src/types/contact.ts
import type { ContentImage } from "@/types/home";

// Empty values mean WordPress has no data, so that part is not shown
export interface ContactContent {
  seoTitle: string;
  hero?: { title: string; text: string; image?: ContentImage };
  title: string;
  subtitle: string;
  addressLabel: string;
  phoneLabel: string;
  map?: { latitude: number; longitude: number };
}

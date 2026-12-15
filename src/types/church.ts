// src/types/church.ts
import type { ContentImage } from "@/types/home";

export interface Church {
  name: string;
  address?: string;
  latitude: number;
  longitude: number;
}

export interface ChurchDirectionsContent {
  seoTitle: string;
  hero?: {
    title: string;
    image?: ContentImage;
    text?: string;
  };
  linkLabel: string;
  items: Church[];
}

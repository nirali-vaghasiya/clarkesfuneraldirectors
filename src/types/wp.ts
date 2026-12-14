// src/types/wp.ts
// Raw shapes returned by the default WordPress REST API (only the fields we request)
export interface WpRendered {
  rendered: string;
}

export interface WpMedia {
  source_url?: string;
  alt_text?: string;
  media_details?: { width?: number; height?: number };
}

export interface WpTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

export interface WpPost {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: WpRendered;
  content?: WpRendered;
  excerpt?: WpRendered;
  tags: number[];
  format: string;
  _embedded?: {
    author?: { name?: string }[];
    "wp:featuredmedia"?: WpMedia[];
    "wp:term"?: WpTerm[][];
  };
}

export interface WpPage {
  title: WpRendered;
  content: WpRendered;
}

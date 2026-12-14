// src/types/site.ts
export interface LinkItem {
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  tagline: string;
  contactTitle: string;
  phone: string;
  addressLines: string[];
  logo: { src: string; width: number; height: number; alt: string };
  menu: LinkItem[];
  externalLink: LinkItem;
  credit: LinkItem;
}

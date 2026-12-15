// src/types/site.ts
export interface EventsBanner {
  title: string;
  text: string;
  image?: SiteImage;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FooterContent {
  logo?: SiteImage;
  ctaTitle: string;
  description: string;
  menuTitle: string;
  menu: LinkItem[];
  contactTitle: string;
  addressLines: string[];
  phone: string;
  headstoneLink?: LinkItem;
  copyright: string;
  creditLink?: LinkItem;
}

// Empty values mean the admin has not filled the field, so that part is not shown
export interface SiteContent {
  name: string;
  logo?: SiteImage;
  menu: LinkItem[];
  phone: string;
  addressLines: string[];
  externalLink?: LinkItem;
  eventsBanner?: EventsBanner;
  footer: FooterContent;
}

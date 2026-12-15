// src/types/wp-site.ts
// Raw WPGraphQL answers for the header and footer
import type { WpHeroFields } from "@/types/wp-hero";

export interface WpMenuItem {
  parentId: string | null;
  label: string | null;
  uri: string | null;
}

export interface WpMenu {
  locations: string[] | null;
  menuItems: { nodes: WpMenuItem[] };
}

export interface WpImageField {
  node: {
    sourceUrl: string;
    altText: string | null;
    mediaDetails: { width: number | null; height: number | null } | null;
  };
}

export interface WpLinkField {
  title: string | null;
  url: string | null;
}

export interface WpHeaderSettings {
  headerLogo: WpImageField | null;
  headerPhone: string | null;
  headerAddress: string | null;
  headerLink: WpLinkField | null;
}

export interface WpFooterSettings {
  footerLogo: WpImageField | null;
  footerCtaTitle: string | null;
  footerDescription: string | null;
  footerMenuTitle: string | null;
  footerContactTitle: string | null;
  footerAddress: string | null;
  footerPhone: string | null;
  footerHeadstoneLink: WpLinkField | null;
  footerCopyright: string | null;
  footerCreditLink: WpLinkField | null;
}

export interface WpLayoutData {
  generalSettings: { title: string | null };
  menus: { nodes: WpMenu[] };
  headerFooterHeadless: {
    // Events banner; absent until the field group is shown in GraphQL there
    pageCommonHeadless?: WpHeroFields | null;
    headerHeadless: WpHeaderSettings | null;
    footerHeadless: WpFooterSettings | null;
  } | null;
}

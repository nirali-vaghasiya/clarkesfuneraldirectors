// src/types/wp-contact.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "Contact Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";

type Text = string | null;

export interface WpContactData {
  generalSettings: { title: Text };
  // JSON from the clarkes-headless-events-hero plugin; absent until it is active
  headlessMapSettings?: Text;
  nodeByUri: {
    title?: Text;
    pageCommonHeadless?: WpHeroFields | null;
    contactPageHeadless?: {
      contactTitle: Text;
      contactDescription: Text;
      addressLabel: Text;
      phoneLabel: Text;
      mapLatitude: number | null;
      mapLongitude: number | null;
    } | null;
  } | null;
}

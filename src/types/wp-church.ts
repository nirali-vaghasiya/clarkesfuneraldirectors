// src/types/wp-church.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "Church Directions Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";

type Text = string | null;

export interface WpChurchRow {
  churchName: Text;
  churchAddress: Text;
  churchLatitude: number | string | null;
  churchLongitude: number | string | null;
}

export interface WpChurchData {
  generalSettings: { title: Text };
  // JSON from the clarkes-headless plugin
  headlessMapSettings: Text;
  nodeByUri: {
    title?: Text;
    pageCommonHeadless?: WpHeroFields | null;
    churchDirectionsPageHeadless?: {
      mapButtonText: Text;
      churchList: WpChurchRow[] | null;
    } | null;
  } | null;
}

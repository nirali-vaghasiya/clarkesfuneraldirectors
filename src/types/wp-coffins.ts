// src/types/wp-coffins.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "Coffin Selection Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";
import type { WpImageField } from "@/types/wp-site";

export interface WpCoffinData {
  generalSettings: { title: string | null };
  nodeByUri: {
    title?: string | null;
    pageCommonHeadless?: WpHeroFields | null;
    coffinSelectionPageHeadless?: {
      coffinList: { coffinImage: WpImageField | null; coffinName: string | null }[] | null;
      coffinNote: string | null;
    } | null;
  } | null;
}

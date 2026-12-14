// src/types/wp-about.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "About Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";
import type { WpImageField, WpLinkField } from "@/types/wp-site";

type Text = string | null;
type WpGallery = { nodes: WpImageField["node"][] } | null;

export interface WpAboutFields {
  familyTitle: Text;
  familyDescription: Text;
  familyImage: WpImageField | null;
  accreditationLogo: WpImageField | null;
  accreditationText: Text;
  accreditationLink: WpLinkField | null;
  historyTitle: Text;
  historyDescription: Text;
  historyImages: WpGallery;
  funeralHomeTitle: Text;
  funeralHomeDescription: Text;
  funeralHomeImages: WpGallery;
  serviceRoomTitle: Text;
  serviceRoomCards: { cardDescription: Text }[] | null;
}

export interface WpAboutData {
  generalSettings: { title: Text };
  nodeByUri: {
    title?: Text;
    pageCommonHeadless?: WpHeroFields | null;
    aboutPageHeadless?: WpAboutFields | null;
  } | null;
}

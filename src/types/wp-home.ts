// src/types/wp-home.ts
// Raw WPGraphQL answer for the "Home Page Headless" fields
import type { WpImageField, WpLinkField } from "@/types/wp-site";

type Text = string | null;

export interface WpHomeFields {
  heroEyebrow: Text;
  heroTitle: Text;
  heroDescription: Text;
  heroBackgroundImage: WpImageField | null;
  heroPrimaryButton: WpLinkField | null;
  heroSecondaryButton: WpLinkField | null;
  ribbonItems: { ribbonItemText: Text }[] | null;
  familyEyebrow: Text;
  familyTitle: Text;
  familyDescription: Text;
  familyImage: WpImageField | null;
  familyTimeline: { timelineYear: Text; timelineDescription: Text }[] | null;
  familyButton: WpLinkField | null;
  helpEyebrow: Text;
  helpTitle: Text;
  helpCards:
    | { cardImage: WpImageField | null; cardTitle: Text; cardDescription: Text; cardButton: WpLinkField | null }[]
    | null;
}

export interface WpHomeData {
  generalSettings: { title: Text; description: Text };
  nodeByUri: { homePageHeadless?: WpHomeFields | null } | null;
}

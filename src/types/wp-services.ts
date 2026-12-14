// src/types/wp-services.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "Our Services Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";
import type { WpImageField } from "@/types/wp-site";

type Text = string | null;

export interface WpServicesFields {
  serviceTitle: Text;
  serviceImage: WpImageField | null;
  serviceNote: Text;
  serviceList: { serviceName: Text }[] | null;
  plannedTitle: Text;
  plannedDescription: Text;
  plannedQuestions: { question: Text; answer: Text }[] | null;
}

export interface WpServicesData {
  generalSettings: { title: Text };
  nodeByUri: {
    title?: Text;
    pageCommonHeadless?: WpHeroFields | null;
    ourServicesPageHeadless?: WpServicesFields | null;
  } | null;
}

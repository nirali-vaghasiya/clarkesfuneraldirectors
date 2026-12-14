// src/lib/map-contact.ts
// Turns the WPGraphQL answer into the Contact page content
import { toPageHero, toSeoTitle } from "@/lib/map-page";
import { toText } from "@/lib/wp-fields";
import type { ContactContent } from "@/types/contact";
import type { WpContactData } from "@/types/wp-contact";

export function mapContactContent(data: WpContactData | null): ContactContent {
  const page = data?.nodeByUri;
  const fields = page?.contactPageHeadless;
  const latitude = fields?.mapLatitude;
  const longitude = fields?.mapLongitude;

  return {
    seoTitle: toSeoTitle(page?.title, data?.generalSettings.title),
    hero: toPageHero(page?.pageCommonHeadless),
    title: toText(fields?.contactTitle),
    subtitle: toText(fields?.contactDescription),
    addressLabel: toText(fields?.addressLabel),
    phoneLabel: toText(fields?.phoneLabel),
    // A map needs both numbers
    map: typeof latitude === "number" && typeof longitude === "number" ? { latitude, longitude } : undefined,
  };
}

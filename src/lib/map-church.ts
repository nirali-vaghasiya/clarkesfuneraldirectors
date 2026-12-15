// src/lib/map-church.ts
// Turns the WPGraphQL answer into the Church Directions page content
import { toPageHero, toSeoTitle } from "@/lib/map-page";
import { toText } from "@/lib/wp-fields";
import type { Church, ChurchDirectionsContent } from "@/types/church";
import type { WpChurchData, WpChurchRow } from "@/types/wp-church";

// An empty box must not become 0, which is a real place on the map
const toNumber = (value: number | string | null) => (value === null || value === "" ? NaN : Number(value));

// A church needs a name and both numbers to be shown
function toChurch(row: WpChurchRow): Church[] {
  const name = toText(row.churchName);
  const latitude = toNumber(row.churchLatitude);
  const longitude = toNumber(row.churchLongitude);
  if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return [];
  return [{ name, address: toText(row.churchAddress) || undefined, latitude, longitude }];
}

export function mapChurchContent(data: WpChurchData | null): ChurchDirectionsContent {
  const page = data?.nodeByUri;
  const fields = page?.churchDirectionsPageHeadless;

  return {
    seoTitle: toSeoTitle(page?.title, data?.generalSettings.title),
    hero: toPageHero(page?.pageCommonHeadless),
    linkLabel: toText(fields?.mapButtonText),
    items: (fields?.churchList ?? []).flatMap(toChurch),
  };
}

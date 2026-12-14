// src/lib/map-coffins.ts
// Turns the WPGraphQL answer into the Coffin Selection page content
import { toPageHero, toSeoTitle } from "@/lib/map-page";
import { toImage, toText } from "@/lib/wp-fields";
import type { CoffinContent } from "@/types/coffins";
import type { WpCoffinData } from "@/types/wp-coffins";

export function mapCoffinContent(data: WpCoffinData | null): CoffinContent {
  const page = data?.nodeByUri;
  const fields = page?.coffinSelectionPageHeadless;

  return {
    seoTitle: toSeoTitle(page?.title, data?.generalSettings.title),
    hero: toPageHero(page?.pageCommonHeadless),
    // A card needs a photo; one without is left out
    items: (fields?.coffinList ?? []).flatMap((row) => {
      const title = toText(row.coffinName);
      const image = toImage(row.coffinImage, title);
      return image ? [{ title, image }] : [];
    }),
    note: toText(fields?.coffinNote),
  };
}

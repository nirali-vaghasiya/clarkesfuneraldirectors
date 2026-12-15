// src/lib/queries/church-directions.ts
import { cache } from "react";
import { CHURCH_DIRECTIONS_TAG, MAP_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapChurchContent } from "@/lib/map-church";
import { PAGE_HERO } from "@/lib/queries/fragments";
import { parseMapSettings } from "@/lib/queries/map";
import { safeLoad } from "@/lib/safe-load";
import type { WpChurchData } from "@/types/wp-church";

const CHURCH_QUERY = `{
  generalSettings { title }
  headlessMapSettings
  nodeByUri(uri: "/church-directions/") {
    ... on Page {
      title
      ${PAGE_HERO}
      churchDirectionsPageHeadless {
        mapButtonText churchList { churchName churchAddress churchLatitude churchLongitude }
      }
    }
  }
}`;

// One call for the page and its map settings, kept one week (?tag=church-directions or ?tag=map)
export const getChurchContent = cache(async () => {
  const data = await safeLoad(() => wpQuery<WpChurchData>(CHURCH_QUERY, [CHURCH_DIRECTIONS_TAG, MAP_TAG]), null);
  return { ...mapChurchContent(data), mapSettings: parseMapSettings(data?.headlessMapSettings) };
});

// src/lib/queries/funeral-home.ts
import { cache } from "react";
import { FUNERAL_HOME_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapFuneralHome } from "@/lib/map-story";
import { IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import type { FuneralHomeContent } from "@/types/story";
import type { WpFuneralHomeData } from "@/types/wp-story";

const FUNERAL_HOME_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/funeral-home/") {
    ... on Page {
      title
      ${PAGE_HERO}
      funeralHomePageHeadless {
        funeralBlocks { blockTitle blockDescription blockImage { ${IMAGE} } }
      }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=funeral-home
// A failed request throws: a page without its content must never be cached.
export const getFuneralHomeContent = cache(async (): Promise<FuneralHomeContent> => {
  return mapFuneralHome(await wpQuery<WpFuneralHomeData>(FUNERAL_HOME_QUERY, [FUNERAL_HOME_TAG]));
});

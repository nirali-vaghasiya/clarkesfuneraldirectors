// src/lib/queries/coffins.ts
import { cache } from "react";
import { COFFIN_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { safeLoad } from "@/lib/safe-load";
import { mapCoffinContent } from "@/lib/map-coffins";
import { IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import type { CoffinContent } from "@/types/coffins";
import type { WpCoffinData } from "@/types/wp-coffins";

const COFFIN_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/coffin-selection/") {
    ... on Page {
      title
      ${PAGE_HERO}
      coffinSelectionPageHeadless { coffinList { coffinImage { ${IMAGE} } coffinName } coffinNote }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=coffin-selection
export const getCoffinContent = cache(async (): Promise<CoffinContent> => {
  return mapCoffinContent(await safeLoad(() => wpQuery<WpCoffinData>(COFFIN_QUERY, [COFFIN_TAG]), null));
});

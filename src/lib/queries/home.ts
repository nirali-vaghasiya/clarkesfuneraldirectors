// src/lib/queries/home.ts
import { cache } from "react";
import { HOME_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { safeLoad } from "@/lib/safe-load";
import { mapHomeContent } from "@/lib/map-home";
import type { HomeContent } from "@/types/home";
import type { WpHomeData } from "@/types/wp-home";

const IMAGE = "node { sourceUrl altText mediaDetails { width height } }";
const LINK = "title url";

const HOME_QUERY = `{
  generalSettings { title description }
  nodeByUri(uri: "/") {
    ... on Page {
      homePageHeadless {
        heroEyebrow heroTitle heroDescription heroBackgroundImage { ${IMAGE} }
        heroPrimaryButton { ${LINK} } heroSecondaryButton { ${LINK} }
        ribbonItems { ribbonItemText }
        familyEyebrow familyTitle familyDescription familyImage { ${IMAGE} }
        familyTimeline { timelineYear timelineDescription } familyButton { ${LINK} }
        helpEyebrow helpTitle
        helpCards { cardImage { ${IMAGE} } cardTitle cardDescription cardButton { ${LINK} } }
      }
    }
  }
}`;

// Cleared with /api/revalidate?tag=home.
export const getHomeContent = cache(async (): Promise<HomeContent> => {
  return mapHomeContent(await safeLoad(() => wpQuery<WpHomeData>(HOME_QUERY, [HOME_TAG]), null));
});

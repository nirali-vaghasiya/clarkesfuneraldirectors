// src/lib/queries/home.ts
import { cache } from "react";
import { HOME_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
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

// Cleared with /api/revalidate?tag=home. A failed request shows no sections instead of an error page.
export const getHomeContent = cache(async (): Promise<HomeContent> => {
  try {
    return mapHomeContent(await wpQuery<WpHomeData>(HOME_QUERY, [HOME_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapHomeContent(null);
  }
});

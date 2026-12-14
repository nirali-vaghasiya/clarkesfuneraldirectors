// src/lib/queries/about.ts
import { cache } from "react";
import { ABOUT_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapAboutContent } from "@/lib/map-about";
import { GALLERY, IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import type { AboutContent } from "@/types/about";
import type { WpAboutData } from "@/types/wp-about";

const ABOUT_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/about/") {
    ... on Page {
      title
      ${PAGE_HERO}
      aboutPageHeadless {
        familyTitle familyDescription familyImage { ${IMAGE} }
        accreditationLogo { ${IMAGE} } accreditationText accreditationLink { title url }
        historyTitle historyDescription historyImages { ${GALLERY} }
        funeralHomeTitle funeralHomeDescription funeralHomeImages { ${GALLERY} }
        serviceRoomTitle serviceRoomCards { cardDescription }
      }
    }
  }
}`;

// One call, cleared with /api/revalidate?tag=about. A failed request shows no sections instead of an error.
export const getAboutContent = cache(async (): Promise<AboutContent> => {
  try {
    return mapAboutContent(await wpQuery<WpAboutData>(ABOUT_QUERY, [ABOUT_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapAboutContent(null);
  }
});

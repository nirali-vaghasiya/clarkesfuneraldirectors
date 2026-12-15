// src/lib/queries/about.ts
import { cache } from "react";
import { ABOUT_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { safeLoad } from "@/lib/safe-load";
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

// One call, cleared with /api/revalidate?tag=about.
export const getAboutContent = cache(async (): Promise<AboutContent> => {
  return mapAboutContent(await safeLoad(() => wpQuery<WpAboutData>(ABOUT_QUERY, [ABOUT_TAG]), null));
});

// src/lib/queries/site.ts
// Header and footer in one query: menus, site name and the "Header Footer headless" options
import { cache } from "react";
import { LAYOUT_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapSiteContent } from "@/lib/map-site";
import type { SiteContent } from "@/types/site";
import type { WpLayoutData } from "@/types/wp-site";

const IMAGE = "node { sourceUrl altText mediaDetails { width height } }";
const LINK = "title url";

const LAYOUT_QUERY = `{
  generalSettings { title }
  menus { nodes { locations menuItems(first: 100) { nodes { parentId label uri } } } }
  headerFooterHeadless {
    headerHeadless {
      headerLogo { ${IMAGE} } headerPhone headerAddress headerLink { ${LINK} }
    }
    footerHeadless {
      footerLogo { ${IMAGE} } footerCtaTitle footerDescription footerMenuTitle
      footerContactTitle footerAddress footerPhone footerHeadstoneLink { ${LINK} }
      footerCopyright footerCreditLink { ${LINK} }
    }
  }
}`;

// One call for every page, then served from the cache. A failed request hides the content, not the page.
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  try {
    return mapSiteContent(await wpQuery<WpLayoutData>(LAYOUT_QUERY, [LAYOUT_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapSiteContent(null);
  }
});

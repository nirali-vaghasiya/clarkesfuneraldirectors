// src/lib/queries/site.ts
// Header and footer in one query: menus, site name and the "Header Footer headless" options
import { cache } from "react";
import { EVENTS_TAG, LAYOUT_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapSiteContent } from "@/lib/map-site";
import { PAGE_HERO } from "@/lib/queries/fragments";
import { safeLoad } from "@/lib/safe-load";
import type { SiteContent } from "@/types/site";
import type { WpLayoutData } from "@/types/wp-site";

const IMAGE = "node { sourceUrl altText mediaDetails { width height } }";
const LINK = "title url";

// The events banner sits on the same options page, so it needs no call of its own
const EVENTS_FIELD = "pageCommonHeadless";

const layoutQuery = (eventsBanner: string) => `{
  generalSettings { title }
  menus { nodes { locations menuItems(first: 100) { nodes { parentId label uri } } } }
  headerFooterHeadless {
    ${eventsBanner}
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

const fetchLayout = (eventsBanner: string) => wpQuery<WpLayoutData>(layoutQuery(eventsBanner), [LAYOUT_TAG, EVENTS_TAG]);

async function loadLayout() {
  try {
    return await fetchLayout(PAGE_HERO);
  } catch (error) {
    // Until the banner group is shown in GraphQL for the options page, the header must still load
    if (!(error instanceof Error && error.message.includes(EVENTS_FIELD))) throw error;
    return fetchLayout("");
  }
}

// One call for every page, then served from the cache.
export const getSiteContent = cache(async (): Promise<SiteContent> => mapSiteContent(await safeLoad(loadLayout, null)));

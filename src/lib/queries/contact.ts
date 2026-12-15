// src/lib/queries/contact.ts
import { cache } from "react";
import { CONTACT_TAG, MAP_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapContactContent } from "@/lib/map-contact";
import { PAGE_HERO } from "@/lib/queries/fragments";
import { FALLBACK_SETTINGS, getMapSettings, parseMapSettings } from "@/lib/queries/map";
import { safeLoad } from "@/lib/safe-load";
import type { WpContactData } from "@/types/wp-contact";

const MAP_FIELD = "headlessMapSettings";

const contactQuery = (extra: string) => `{
  generalSettings { title }
  ${extra}
  nodeByUri(uri: "/contact-2/") {
    ... on Page {
      title
      ${PAGE_HERO}
      contactPageHeadless { contactTitle contactDescription addressLabel phoneLabel mapLatitude mapLongitude }
    }
  }
}`;

const fetchContact = (extra: string) => wpQuery<WpContactData>(contactQuery(extra), [CONTACT_TAG, MAP_TAG]);

async function loadContact() {
  try {
    const data = await fetchContact(MAP_FIELD);
    return { ...mapContactContent(data), mapSettings: parseMapSettings(data.headlessMapSettings) };
  } catch (error) {
    // Without the plugin field, the settings need their own call
    if (!(error instanceof Error && error.message.includes(MAP_FIELD))) throw error;
    const [data, mapSettings] = await Promise.all([fetchContact(""), getMapSettings()]);
    return { ...mapContactContent(data), mapSettings };
  }
}

// One call for the page and its map settings, kept one week (?tag=contact or ?tag=map)
export const getContactContent = cache(() => safeLoad(loadContact, { ...mapContactContent(null), mapSettings: FALLBACK_SETTINGS }));

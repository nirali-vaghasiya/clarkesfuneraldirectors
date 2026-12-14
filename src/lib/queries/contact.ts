// src/lib/queries/contact.ts
import { cache } from "react";
import { CONTACT_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapContactContent } from "@/lib/map-contact";
import { PAGE_HERO } from "@/lib/queries/fragments";
import type { ContactContent } from "@/types/contact";
import type { WpContactData } from "@/types/wp-contact";

const CONTACT_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/contact-2/") {
    ... on Page {
      title
      ${PAGE_HERO}
      contactPageHeadless { contactTitle contactDescription addressLabel phoneLabel mapLatitude mapLongitude }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=contact
export const getContactContent = cache(async (): Promise<ContactContent> => {
  try {
    return mapContactContent(await wpQuery<WpContactData>(CONTACT_QUERY, [CONTACT_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapContactContent(null);
  }
});

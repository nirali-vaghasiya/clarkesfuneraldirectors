// src/lib/queries/services.ts
import { cache } from "react";
import { OUR_SERVICES_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapServicesContent } from "@/lib/map-services";
import { IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import type { ServicesContent } from "@/types/services";
import type { WpServicesData } from "@/types/wp-services";

const SERVICES_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/our-services/") {
    ... on Page {
      title
      ${PAGE_HERO}
      ourServicesPageHeadless {
        serviceTitle serviceImage { ${IMAGE} } serviceNote serviceList { serviceName }
        plannedTitle plannedDescription plannedQuestions { question answer }
      }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=our-services
export const getServicesContent = cache(async (): Promise<ServicesContent> => {
  try {
    return mapServicesContent(await wpQuery<WpServicesData>(SERVICES_QUERY, [OUR_SERVICES_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapServicesContent(null);
  }
});

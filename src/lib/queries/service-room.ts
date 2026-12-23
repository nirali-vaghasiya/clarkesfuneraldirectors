// src/lib/queries/service-room.ts
import { cache } from "react";
import { SERVICE_ROOM_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapServiceRoom } from "@/lib/map-story";
import { IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import { safeLoad } from "@/lib/safe-load";
import type { ServiceRoomContent } from "@/types/story";
import type { WpServiceRoomData } from "@/types/wp-story";

const SERVICE_ROOM_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/service-room/") {
    ... on Page {
      title
      ${PAGE_HERO}
      serviceRoomPageHeadless {
        memoryTitle memoryDescription
        servicesTitle servicesDescription servicesImage { ${IMAGE} }
      }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=service-room
export const getServiceRoomContent = cache(async (): Promise<ServiceRoomContent> => {
  return mapServiceRoom(await safeLoad(() => wpQuery<WpServiceRoomData>(SERVICE_ROOM_QUERY, [SERVICE_ROOM_TAG]), null));
});

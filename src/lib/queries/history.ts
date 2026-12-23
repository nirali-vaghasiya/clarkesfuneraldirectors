// src/lib/queries/history.ts
import { cache } from "react";
import { HISTORY_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapHistory } from "@/lib/map-story";
import { GALLERY, PAGE_HERO } from "@/lib/queries/fragments";
import { safeLoad } from "@/lib/safe-load";
import type { HistoryContent } from "@/types/story";
import type { WpHistoryData } from "@/types/wp-story";

const HISTORY_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/history/") {
    ... on Page {
      title
      ${PAGE_HERO}
      historyPageHeadless {
        storyTitle storyDescription storyImages { ${GALLERY} }
        closingTitle closingDescription
      }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=history
export const getHistoryContent = cache(async (): Promise<HistoryContent> => {
  return mapHistory(await safeLoad(() => wpQuery<WpHistoryData>(HISTORY_QUERY, [HISTORY_TAG]), null));
});

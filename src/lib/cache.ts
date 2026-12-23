// src/lib/cache.ts
// The one cache rule for all WordPress data: kept one week, cleared by tag (see /api/revalidate).
import { ALL_TAG } from "@/lib/cacheTags";

export const ONE_WEEK = 60 * 60 * 24 * 7;

// Cache settings for fetch(): one week (or less) plus the "wordpress" tag and any page tags
export function wpCache(tags: string[] = [], revalidate = ONE_WEEK) {
  return { revalidate, tags: [ALL_TAG, ...tags] };
}

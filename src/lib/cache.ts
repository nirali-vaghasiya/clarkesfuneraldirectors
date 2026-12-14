// src/lib/cache.ts
// The one cache rule for all WordPress data: kept one week, cleared by tag (see /api/revalidate).
export const ONE_WEEK = 60 * 60 * 24 * 7;

// Every WordPress answer carries this tag, so one URL can clear everything
export const ALL_TAG = "wordpress";

// Cache settings for fetch(): one week plus the "wordpress" tag and any page tags
export function wpCache(tags: string[] = []) {
  return { revalidate: ONE_WEEK, tags: [ALL_TAG, ...tags] };
}

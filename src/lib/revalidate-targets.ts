// src/lib/revalidate-targets.ts
// Turns the names sent to /api/revalidate into cache tags and page addresses
import {
  ALL_TAG, BLOG_TAG, CONTACT_TAG, EVENTS_DAY_TAG, eventTag, HOME_TAG, LAYOUT_TAG, MAINTENANCE_TAG, MAP_TAG, pageTag,
} from "@/lib/cacheTags";

export type RevalidateTarget = { tags: string[]; path?: string; layout?: boolean };

// Only simple names are allowed, so a bad value cannot reach the cache
const SAFE_NAME = /^[a-z0-9][a-z0-9:_.%-]{0,200}$/i;

// Groups that are not a page address. No path: purging the root layout would also reload every page's own data.
const GROUP_TAGS = [LAYOUT_TAG, MAP_TAG, MAINTENANCE_TAG, EVENTS_DAY_TAG];

export function eventTarget(name: string): RevalidateTarget | null {
  const event = name.trim();
  return SAFE_NAME.test(event) ? { tags: [eventTag(event)], path: `/event/${event}` } : null;
}

export function tagTarget(name: string): RevalidateTarget | null {
  const tag = name.trim().split("/").filter(Boolean).pop();
  if (!tag || !SAFE_NAME.test(tag)) return null;

  if (tag === "all") return { tags: [ALL_TAG], path: "/", layout: true };
  if (GROUP_TAGS.includes(tag)) return { tags: [tag] };
  if (tag === "home") return { tags: [HOME_TAG], path: "/" };
  // The page address is /contact-2, its tag is shorter
  if (tag === "contact" || tag === "contact-2") return { tags: [CONTACT_TAG], path: "/contact-2" };
  // /blog also clears every post list
  if (tag === BLOG_TAG) return { tags: [BLOG_TAG, pageTag(tag)], path: "/blog" };
  // /events and /news have sub pages (months, page 2), so the whole branch goes
  return { tags: [pageTag(tag)], path: `/${tag}`, layout: tag === "events" || tag === "news" };
}

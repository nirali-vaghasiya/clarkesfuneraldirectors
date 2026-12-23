// src/lib/queries/events.ts
import { cache } from "react";
import { EVENTS_DAY_TAG, EVENTS_TAG, eventTag } from "@/lib/cacheTags";
import { secondsToMidnight, siteDay } from "@/lib/site-day";
import { isSlug } from "@/lib/slug";
import { wpGet } from "@/lib/wp-client";
import type { EventDetail, EventsPage, EventsQuery } from "@/types/events";

// "Upcoming", "today" and "has passed" change at midnight, so answers are kept until then.
// The date in the address gives every day its own copy; WordPress ignores it.
function getForToday<T>(path: string, params: Record<string, string | number | undefined>, tags: string[]) {
  return wpGet<T>(path, { ...params, _day: siteDay() }, [EVENTS_TAG, EVENTS_DAY_TAG, ...tags], secondsToMidnight());
}

export async function getEvents(query: EventsQuery = {}): Promise<EventsPage> {
  const page = await getForToday<EventsPage>("events", { ...query, neighbours: query.neighbours ? 1 : undefined }, []);
  if (!page) throw new Error("Events API not found. Is the clarkes-headless plugin active?");
  return page;
}

export const getEvent = cache(async (slug: string): Promise<EventDetail | null> => {
  if (!isSlug(slug)) return null;
  return getForToday<EventDetail>(`events/${encodeURIComponent(slug)}`, {}, [eventTag(slug)]);
});

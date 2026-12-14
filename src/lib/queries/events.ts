// src/lib/queries/events.ts
import { EVENTS_TAG, eventTag } from "@/lib/cacheTags";
import { wpGet } from "@/lib/wp-client";
import type { EventDetail, EventsPage, EventsQuery } from "@/types/events";

export async function getEvents(query: EventsQuery = {}): Promise<EventsPage> {
  const page = await wpGet<EventsPage>("events", { ...query, neighbours: query.neighbours ? 1 : undefined }, [EVENTS_TAG]);
  if (!page) throw new Error("Events API not found. Is the clarkes-headless plugin active?");
  return page;
}

export async function getEvent(slug: string): Promise<EventDetail | null> {
  return wpGet<EventDetail>(`events/${encodeURIComponent(slug)}`, {}, [EVENTS_TAG, eventTag(slug)]);
}

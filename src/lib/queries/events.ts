// src/lib/queries/events.ts
import { wpGet } from "@/lib/wp-client";
import type { EventDetail, EventsPage, EventsQuery } from "@/types/events";

// Views that depend on "today" refresh sooner than the usual hour
export async function getEvents(query: EventsQuery = {}, revalidate = 3600): Promise<EventsPage> {
  const page = await wpGet<EventsPage>("events", { ...query }, revalidate);
  if (!page) throw new Error("Events API not found. Is the clarkes-headless plugin active?");
  return page;
}

export async function getEvent(slug: string): Promise<EventDetail | null> {
  return wpGet<EventDetail>(`events/${encodeURIComponent(slug)}`);
}

// app/(site)/events-search/[[...view]]/page.tsx
// Answers /events addresses that have a search in the query. Visitors never see this path.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventsScreen from "@/components/events/EventsScreen";
import { parseView } from "@/lib/events-routes";
import { getEventsForView } from "@/lib/queries/eventsView";
import { getSiteContent } from "@/lib/queries/site";
import { safeLoad } from "@/lib/safe-load";

export const metadata: Metadata = { title: "Events", robots: { index: false } };

type Props = {
  params: Promise<{ view?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function EventsSearchPage({ params, searchParams }: Props) {
  const [{ view }, sp] = await Promise.all([params, searchParams]);
  const state = parseView(view, sp);
  if (!state) notFound();

  const [data, { eventsBanner }] = await Promise.all([safeLoad(() => getEventsForView(state), null), getSiteContent()]);
  return <EventsScreen data={data} search={state.search} banner={eventsBanner} />;
}

// app/events/[[...view]]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventsView from "@/components/events/EventsView";
import { parseView } from "@/lib/events-routes";
import { getEventsForView } from "@/lib/queries/eventsView";

export const metadata: Metadata = { title: "Events" };

type Props = {
  params: Promise<{ view?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function EventsPage({ params, searchParams }: Props) {
  const [{ view }, sp] = await Promise.all([params, searchParams]);
  const state = parseView(view, sp);
  if (!state) notFound();

  const data = await getEventsForView(state);
  return <EventsView data={data} search={state.search} />;
}

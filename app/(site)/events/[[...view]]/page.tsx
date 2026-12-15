// app/events/[[...view]]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventsHero from "@/components/events/EventsHero";
import EventsView from "@/components/events/EventsView";
import { parseView } from "@/lib/events-routes";
import { getEventsForView } from "@/lib/queries/eventsView";
import { getSiteContent } from "@/lib/queries/site";
import { safeLoad } from "@/lib/safe-load";

export const metadata: Metadata = { title: "Events" };

type Props = {
  params: Promise<{ view?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function EventsPage({ params, searchParams }: Props) {
  const [{ view }, sp] = await Promise.all([params, searchParams]);
  const state = parseView(view, sp);
  if (!state) notFound();

  // The layout already loads the site content, so this adds no call
  const [data, { eventsBanner }] = await Promise.all([safeLoad(() => getEventsForView(state), null), getSiteContent()]);
  if (!data) {
    return (
      <main>
        <EventsHero hero={eventsBanner} />
      </main>
    );
  }
  return <EventsView data={data} search={state.search} banner={eventsBanner} />;
}

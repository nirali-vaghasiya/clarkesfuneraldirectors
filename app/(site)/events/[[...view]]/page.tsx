// app/(site)/events/[[...view]]/page.tsx
// Made on the first visit and then kept. A search goes to /events-search instead (see next.config.ts).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventsScreen from "@/components/events/EventsScreen";
import { parseView } from "@/lib/events-routes";
import { noPagesInBuild } from "@/lib/first-visit";
import { getEventsForView } from "@/lib/queries/eventsView";
import { getSiteContent } from "@/lib/queries/site";
import { safeLoad } from "@/lib/safe-load";

export const metadata: Metadata = { title: "Events" };

type Props = { params: Promise<{ view?: string[] }> };

export const generateStaticParams = noPagesInBuild;

export default async function EventsPage({ params }: Props) {
  const state = parseView((await params).view);
  if (!state) notFound();

  // The layout already loads the site content, so this adds no call
  const [data, { eventsBanner }] = await Promise.all([safeLoad(() => getEventsForView(state), null), getSiteContent()]);
  return <EventsScreen data={data} search="" banner={eventsBanner} />;
}

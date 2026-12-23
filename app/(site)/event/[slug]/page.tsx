// app/event/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventSingle from "@/components/events/EventSingle";
import { noPagesInBuild } from "@/lib/first-visit";
import { getEvent } from "@/lib/queries/events";
import { getSiteContent } from "@/lib/queries/site";
import { safeLoad } from "@/lib/safe-load";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await safeLoad(() => getEvent(slug), undefined);
  if (!event) return {};
  return { title: event.title, description: event.excerpt || undefined };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const [event, { eventsBanner }] = await Promise.all([safeLoad(() => getEvent(slug), undefined), getSiteContent()]);
  if (event === undefined) return <main />;
  if (event === null) notFound();

  return <EventSingle event={event} banner={eventsBanner} />;
}

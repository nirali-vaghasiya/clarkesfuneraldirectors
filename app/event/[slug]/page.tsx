// app/event/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EventSingle from "@/components/events/EventSingle";
import { getEvent } from "@/lib/queries/events";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  return { title: event.title, description: event.excerpt || undefined };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  return <EventSingle event={event} />;
}

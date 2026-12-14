// src/components/events/EventCard.tsx
import Image from "next/image";
import Link from "next/link";
import { weekdayShort } from "@/lib/calendar";
import type { EventSummary } from "@/types/events";

type Props = {
  event: EventSummary;
  // "weekday" is used under a month heading; "full" shows month, day and year
  dateStyle?: "weekday" | "full";
};

export default function EventCard({ event, dateStyle = "full" }: Props) {
  const href = `/event/${event.slug}`;
  const { month, day, year } = event.start_parts;

  return (
    <article className="flex gap-6 py-6">
      <div className="w-16 shrink-0 text-center">
        {dateStyle === "weekday" ? (
          <>
            <div className="text-xs uppercase">{weekdayShort(event.start.slice(0, 10))}</div>
            <div className="text-2xl font-bold">{day}</div>
          </>
        ) : (
          <>
            <div className="text-xs uppercase">{month}</div>
            <div className="text-2xl font-bold">{day}</div>
            <div className="text-xs">{year}</div>
          </>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm">{event.schedule}</p>
        <h2 className="text-xl font-semibold">
          <Link href={href}>{event.title}</Link>
        </h2>
        {event.venue_name && <p className="text-sm">{event.venue_name}</p>}
        {event.excerpt && <p className="mt-2">{event.excerpt}</p>}
      </div>
      {event.image && (
        <Link href={href} className="hidden w-1/3 shrink-0 sm:block">
          <Image
            src={event.image.url}
            alt={event.image.alt || event.title}
            width={event.image.width}
            height={event.image.height}
            sizes="(min-width: 640px) 33vw, 100vw"
            className="h-auto w-full"
          />
        </Link>
      )}
    </article>
  );
}

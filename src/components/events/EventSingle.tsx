// src/components/events/EventSingle.tsx
import Image from "next/image";
import Link from "next/link";
import type { EventDetail } from "@/types/events";
import CalendarMenu from "./CalendarMenu";
import EventDetailsBox from "./EventDetailsBox";

export default function EventSingle({ event }: { event: EventDetail }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {event.is_past && <p className="mb-6 bg-gray-100 p-4">This event has passed.</p>}

      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <EventDetailsBox event={event} />

        <article>
          <h1 className="text-3xl font-bold">{event.title}</h1>
          <p className="mt-2">{event.schedule}</p>

          {event.image && (
            <Image
              src={event.image.url}
              alt={event.image.alt || event.title}
              width={event.image.width}
              height={event.image.height}
              sizes="(min-width: 768px) 66vw, 100vw"
              className="mt-6 h-auto w-full"
              priority
            />
          )}

          <div className="mt-6" dangerouslySetInnerHTML={{ __html: event.content }} />

          <div className="mt-8">
            <CalendarMenu label="Add to calendar" links={event.calendar_links} />
          </div>

          <p className="mt-8">
            <Link href="/events">&laquo; All events</Link>
          </p>
        </article>
      </div>
    </div>
  );
}

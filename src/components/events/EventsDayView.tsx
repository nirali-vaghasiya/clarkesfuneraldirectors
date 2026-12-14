// src/components/events/EventsDayView.tsx
import type { EventSummary } from "@/types/events";
import EventList from "./EventList";
import EventsEmptyMessage from "./EventsEmptyMessage";

type Props = { events: EventSummary[]; search: string; isPast: boolean };

export default function EventsDayView({ events, search, isPast }: Props) {
  if (events.length === 0) {
    const message = search
      ? "There were no results found."
      : isPast
        ? "There are no past events."
        : "There are no upcoming events.";
    return <EventsEmptyMessage message={message} />;
  }
  return <EventList events={events} />;
}

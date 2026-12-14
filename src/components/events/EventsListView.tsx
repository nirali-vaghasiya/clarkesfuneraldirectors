// src/components/events/EventsListView.tsx
import type { EventsViewData } from "@/types/events";
import EventList from "./EventList";
import EventsEmptyMessage from "./EventsEmptyMessage";
import styles from "./EventsPage.module.css";

type Props = { data: Extract<EventsViewData, { kind: "list" }>; search: string };

export default function EventsListView({ data, search }: Props) {
  const { page, past, mode } = data;

  if (page.items.length > 0) {
    // Past pages arrive newest first but read oldest first, like in WordPress
    const events = mode === "past" ? [...page.items].reverse() : page.items;
    return <EventList events={events} groupByMonth />;
  }

  const message = search
    ? "There were no results found."
    : mode === "past"
      ? "There are no past events."
      : "There are no upcoming events.";

  return (
    <>
      <EventsEmptyMessage message={message} />
      {mode === "upcoming" && past && past.items.length > 0 && (
        <>
          <h2 className={styles.pastTitle}>Latest Past Events</h2>
          <EventList events={past.items} />
        </>
      )}
    </>
  );
}

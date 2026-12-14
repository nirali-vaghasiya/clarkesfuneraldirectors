// src/components/events/EventList.tsx
import { formatMonth } from "@/lib/calendar";
import type { EventSummary } from "@/types/events";
import EventCard from "./EventCard";
import styles from "./EventList.module.css";

type Props = { events: EventSummary[]; groupByMonth?: boolean };

// Events arrive sorted, so a new heading starts whenever the month changes
function groupMonths(events: EventSummary[]) {
  const groups: { month: string; events: EventSummary[] }[] = [];
  for (const event of events) {
    const month = event.start.slice(0, 7);
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.events.push(event);
    else groups.push({ month, events: [event] });
  }
  return groups;
}

export default function EventList({ events, groupByMonth = false }: Props) {
  if (!groupByMonth) {
    return (
      <div className={styles.list}>
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {groupMonths(events).map((group) => (
        <section key={group.month} className={styles.month}>
          <h2 className={styles.monthHeading}>
            <span>{formatMonth(group.month)}</span>
            <span aria-hidden="true" className={styles.rule} />
          </h2>
          {group.events.map((event) => (
            <EventCard key={event.id} event={event} dateStyle="weekday" />
          ))}
        </section>
      ))}
    </div>
  );
}

// src/components/events/EventCard.tsx
import Image from "next/image";
import Link from "next/link";
import { weekdayShort } from "@/lib/calendar";
import type { EventSummary } from "@/types/events";
import styles from "./EventList.module.css";

type Props = {
  event: EventSummary;
  // "weekday" is used under a month heading; "full" shows month, day and year
  dateStyle?: "weekday" | "full";
};

export default function EventCard({ event, dateStyle = "full" }: Props) {
  const href = `/event/${event.slug}`;
  const { month, day, year } = event.start_parts;

  return (
    <article className={styles.card}>
      <div className={styles.date}>
        {dateStyle === "weekday" ? (
          <>
            <span className={styles.dateSmall}>{weekdayShort(event.start.slice(0, 10))}</span>
            <span className={styles.dateDay}>{day}</span>
          </>
        ) : (
          <>
            <span className={styles.dateSmall}>{month}</span>
            <span className={styles.dateDay}>{day}</span>
            <span className={styles.dateSmall}>{year}</span>
          </>
        )}
      </div>
      <div className={styles.info}>
        <p className={styles.schedule}>{event.schedule}</p>
        <h2 className={styles.title}>
          <Link href={href}>{event.title}</Link>
        </h2>
        {event.venue_name && <p className={styles.venue}>{event.venue_name}</p>}
        {event.excerpt && <p className={styles.excerpt}>{event.excerpt}</p>}
      </div>
      {event.image && (
        <Link href={href} className={styles.image}>
          <Image
            src={event.image.url}
            alt={event.image.alt || event.title}
            width={event.image.width}
            height={event.image.height}
            sizes="(min-width: 640px) 30vw, 100vw"
          />
        </Link>
      )}
    </article>
  );
}

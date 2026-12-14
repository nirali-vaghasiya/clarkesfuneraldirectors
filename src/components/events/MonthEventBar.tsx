// src/components/events/MonthEventBar.tsx
import Image from "next/image";
import Link from "next/link";
import type { Segment } from "@/lib/monthLayout";
import styles from "./EventsMonth.module.css";

// A bar in the month grid. Hover or keyboard focus shows a small card, like in WordPress.
export default function MonthEventBar({ seg }: { seg: Segment }) {
  const { event } = seg;
  const multiDay = event.start.slice(0, 10) !== event.end.slice(0, 10);
  // Bars on the right half open the card to the left so it stays on screen
  const cardSide = seg.startCol > 3 ? styles.tipRight : styles.tipLeft;

  return (
    <div
      className={styles.barWrap}
      style={{ gridColumn: `${seg.startCol + 1} / ${seg.endCol + 2}`, gridRow: seg.lane + 1 }}
    >
      <Link
        href={`/event/${event.slug}`}
        className={[styles.bar, seg.isStart && styles.barStart, seg.isEnd && styles.barEnd].filter(Boolean).join(" ")}
        data-multi-day={multiDay || undefined}
      >
        {event.title}
      </Link>

      <div
        role="tooltip"
        className={`${styles.tip} ${cardSide}`}
      >
        {event.image && (
          <Image
            src={event.image.url}
            alt=""
            width={event.image.width}
            height={event.image.height}
            sizes="256px"
          />
        )}
        <p>{event.schedule}</p>
        <p className={styles.tipTitle}>{event.title}</p>
        {event.excerpt && <p>{event.excerpt}</p>}
      </div>
    </div>
  );
}

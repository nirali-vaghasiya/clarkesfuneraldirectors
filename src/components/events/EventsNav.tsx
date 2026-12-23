// src/components/events/EventsNav.tsx
import Link from "next/link";
import type { EventsNavModel } from "@/lib/events-nav";
import EventsDatePicker from "./EventsDatePicker";
import styles from "./EventsPage.module.css";

type Props = { nav: EventsNavModel; today: string; weekStart: number; search: string };

function Arrow({ href, label, children }: { href: string | null; label: string; children: string }) {
  if (!href) {
    return (
      <span aria-label={`${label} (not available)`} className={`${styles.arrow} ${styles.disabled}`}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} prefetch={false} rel="nofollow" aria-label={label} className={styles.arrow}>
      {children}
    </Link>
  );
}

export default function EventsNav({ nav, today, weekStart, search }: Props) {
  return (
    <div className={styles.nav}>
      <Arrow href={nav.prevHref} label="Previous">
        &lsaquo;
      </Arrow>
      <Arrow href={nav.nextHref} label="Next">
        &rsaquo;
      </Arrow>
      <Link href={nav.todayHref} className={styles.todayLink}>
        {nav.labels.today}
      </Link>
      <EventsDatePicker
        key={`${nav.picker.kind}-${nav.picker.value}`}
        title={nav.title}
        kind={nav.picker.kind}
        value={nav.picker.value}
        today={today}
        weekStart={weekStart}
        search={search}
      />
    </div>
  );
}

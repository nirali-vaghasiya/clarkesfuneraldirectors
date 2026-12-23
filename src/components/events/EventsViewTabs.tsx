// src/components/events/EventsViewTabs.tsx
import Link from "next/link";
import { dayUrl, listUrl, listUrlForDate, monthUrl } from "@/lib/events-routes";
import styles from "./EventsPage.module.css";

type Props = {
  active: "list" | "month" | "day";
  search: string;
  // The date being looked at, kept when switching view. Null means "now".
  day: string | null;
  today: string;
};

export default function EventsViewTabs({ active, search, day, today }: Props) {
  // A date of today is the same as the default view, so the list stays "Upcoming"
  const listDay = day && day !== today ? day : null;
  const tabs = [
    { key: "list", label: "List", href: listDay ? listUrlForDate(listDay, today, search) : listUrl("upcoming", search) },
    { key: "month", label: "Month", href: monthUrl(day ? day.slice(0, 7) : null, search) },
    { key: "day", label: "Day", href: dayUrl(day, search) },
  ] as const;

  return (
    <nav aria-label="Event views" className={styles.tabs}>
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          prefetch={false}
          href={tab.href}
          aria-current={tab.key === active ? "page" : undefined}
          className={tab.key === active ? `${styles.tab} ${styles.tabActive}` : styles.tab}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

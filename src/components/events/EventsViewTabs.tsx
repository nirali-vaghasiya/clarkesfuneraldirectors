// src/components/events/EventsViewTabs.tsx
import Link from "next/link";
import { dayUrl, listUrl, listUrlForDate, monthUrl } from "@/lib/events-routes";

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
    <nav aria-label="Event views" className="flex gap-4">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          aria-current={tab.key === active ? "page" : undefined}
          className={tab.key === active ? "border-b-2 font-bold" : ""}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}

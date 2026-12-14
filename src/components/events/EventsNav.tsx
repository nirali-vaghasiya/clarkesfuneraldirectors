// src/components/events/EventsNav.tsx
import Link from "next/link";
import type { EventsNavModel } from "@/lib/events-nav";
import EventsDatePicker from "./EventsDatePicker";

type Props = { nav: EventsNavModel; today: string; weekStart: number; search: string };

function Arrow({ href, label, children }: { href: string | null; label: string; children: string }) {
  if (!href) {
    return (
      <span aria-label={`${label} (not available)`} className="px-2 text-2xl text-gray-300">
        {children}
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} className="px-2 text-2xl">
      {children}
    </Link>
  );
}

export default function EventsNav({ nav, today, weekStart, search }: Props) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <Arrow href={nav.prevHref} label="Previous">
        &lsaquo;
      </Arrow>
      <Arrow href={nav.nextHref} label="Next">
        &rsaquo;
      </Arrow>
      <Link href={nav.todayHref} className="border px-3 py-1 text-sm">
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

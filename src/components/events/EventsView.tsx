// src/components/events/EventsView.tsx
import { buildNav } from "@/lib/events-nav";
import { EVENTS_BASE } from "@/lib/events-routes";
import type { EventsViewData } from "@/types/events";
import type { EventsBanner } from "@/types/site";
import EventSearchForm from "./EventSearchForm";
import EventsDayView from "./EventsDayView";
import EventsListView from "./EventsListView";
import EventsMonthView from "./EventsMonthView";
import CalendarMenu from "./CalendarMenu";
import EventsBottomNav from "./EventsBottomNav";
import EventsEmptyMessage from "./EventsEmptyMessage";
import EventsNav from "./EventsNav";
import EventsHero from "./EventsHero";
import EventsViewTabs from "./EventsViewTabs";
import styles from "./EventsPage.module.css";

type Props = { data: EventsViewData; search: string; banner?: EventsBanner };

// The date the visitor is looking at, so the tabs can keep it
function contextDay(data: EventsViewData): string | null {
  if (data.kind === "day") return data.day;
  if (data.kind === "month") {
    return data.month === data.page.today.slice(0, 7)
      ? data.page.today
      : `${data.month}-01`;
  }
  return data.from || null;
}

// Search keeps the current view and date
function searchTarget(data: EventsViewData): {
  action: string;
  hidden: Record<string, string>;
} {
  if (data.kind === "month")
    return { action: `${EVENTS_BASE}/month/${data.month}`, hidden: {} };
  if (data.kind === "day")
    return { action: `${EVENTS_BASE}/day/${data.day}`, hidden: {} };
  if (data.mode === "from") {
    return {
      action: `${EVENTS_BASE}/list`,
      hidden: { "tribe-bar-date": data.from, eventDisplay: "list" },
    };
  }
  if (data.mode === "past") {
    const hidden: Record<string, string> = { eventDisplay: "past" };
    if (data.from) hidden["tribe-bar-date"] = data.from;
    return { action: `${EVENTS_BASE}/list`, hidden };
  }
  return { action: EVENTS_BASE, hidden: {} };
}

export default function EventsView({ data, search, banner }: Props) {
  const nav = buildNav(data, search);
  const { action, hidden } = searchTarget(data);

  return (
    <main className={styles.main}>
      <EventsHero hero={banner} />
      <div className={`${styles.container} ${styles.body}`}>
        <div className={styles.toolbar}>
          <EventSearchForm
            action={action}
            hidden={hidden}
            defaultValue={search}
          />
          <EventsViewTabs
            active={data.kind}
            search={search}
            day={contextDay(data)}
            today={data.page.today}
          />
        </div>

        <EventsNav
          nav={nav}
          today={data.page.today}
          weekStart={data.page.week_starts_on}
          search={search}
        />

        {data.kind === "list" && <EventsListView data={data} search={search} />}
        {data.kind === "month" && data.page.items.length === 0 && (
          <EventsEmptyMessage
            message={
              search
                ? "There were no results found."
                : data.month >= data.page.today.slice(0, 7)
                  ? "There are no upcoming events."
                  : "There are no past events."
            }
          />
        )}
        {data.kind === "month" && (
          <EventsMonthView
            month={data.month}
            events={data.page.items}
            weekStart={data.page.week_starts_on}
            today={data.page.today}
            search={search}
          />
        )}
        {data.kind === "day" && (
          <EventsDayView
            events={data.page.items}
            search={search}
            isPast={data.day < data.page.today}
          />
        )}

        <EventsBottomNav nav={nav} />
        <div className={styles.subscribe}>
          <CalendarMenu
            label="Subscribe to calendar"
            links={data.page.subscribe_links}
          />
        </div>
      </div>
    </main>
  );
}

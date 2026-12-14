// src/lib/events-nav.ts
// Works out title, arrows and Today link for each view.
import { addDays, addMonths, formatLongDate, formatMonth, formatOrdinalDate } from "@/lib/calendar";
import { dayUrl, listUrl, monthUrl } from "@/lib/events-routes";
import type { EventsPage, EventsViewData } from "@/types/events";

export type EventsNavModel = {
  title: string;
  prevHref: string | null;
  nextHref: string | null;
  // Bottom links can be greyed out when there is nothing further, while the top arrows stay active
  bottomPrevHref: string | null;
  bottomNextHref: string | null;
  todayHref: string;
  labels: { prev: string; next: string; today: string };
  picker: { kind: "list" | "month" | "day"; value: string };
};

type NavBase = Omit<EventsNavModel, "bottomPrevHref" | "bottomNextHref">;

// Most views use the same links at the top and the bottom
const sameBottom = (nav: NavBase): EventsNavModel => ({
  ...nav,
  bottomPrevHref: nav.prevHref,
  bottomNextHref: nav.nextHref,
});

// Past pages come newest first: show the range they cover, like "15th January 2015 - Now"
function pastTitle(page: EventsPage, before: string) {
  if (page.items.length === 0) return "Past";
  const oldest = formatOrdinalDate(page.items[page.items.length - 1].start.slice(0, 10));
  const newest = formatOrdinalDate(page.items[0].start.slice(0, 10));
  if (page.page > 1) return `${oldest} - ${newest}`;
  return `${oldest} - ${before ? formatOrdinalDate(before) : "Now"}`;
}

export function buildNav(data: EventsViewData, search: string): EventsNavModel {
  if (data.kind === "month") {
    return sameBottom({
      title: formatMonth(data.month),
      prevHref: monthUrl(addMonths(data.month, -1), search),
      nextHref: monthUrl(addMonths(data.month, 1), search),
      todayHref: monthUrl(null, search),
      labels: { prev: "Previous Month", next: "Next Month", today: "This Month" },
      picker: { kind: "month", value: data.month },
    });
  }

  if (data.kind === "day") {
    const prevHref = dayUrl(addDays(data.day, -1), search);
    const nextHref = dayUrl(addDays(data.day, 1), search);
    return {
      title: formatOrdinalDate(data.day),
      prevHref,
      nextHref,
      bottomPrevHref: data.hasBefore ? prevHref : null,
      bottomNextHref: data.hasAfter ? nextHref : null,
      // Like WordPress, Today in the day view goes back to the default list
      todayHref: listUrl("upcoming", search),
      labels: { prev: "Previous Day", next: "Next Day", today: "Today" },
      picker: { kind: "day", value: data.day },
    };
  }

  const { page, mode, from } = data;
  const todayHref = listUrl("upcoming", search);
  const labels = { prev: "Previous Events", next: "Next Events", today: "Today" };

  if (mode === "past") {
    return sameBottom({
      title: pastTitle(page, from),
      // Older events are on higher pages
      prevHref: page.page < page.total_pages ? listUrl("past", search, page.page + 1, from) : null,
      nextHref:
        page.page > 1
          ? listUrl("past", search, page.page - 1, from)
          : from
            ? listUrl("from", search, 1, from)
            : listUrl("upcoming", search),
      todayHref,
      labels,
      picker: { kind: "list", value: page.today },
    });
  }

  const hasPast = (data.past?.total ?? 0) > 0;
  return sameBottom({
    title: mode === "from" ? `From ${formatLongDate(from)}` : "Upcoming",
    prevHref:
      page.page > 1
        ? listUrl(mode, search, page.page - 1, from)
        : mode === "upcoming" && hasPast
          ? listUrl("past", search)
          : null,
    nextHref: page.page < page.total_pages ? listUrl(mode, search, page.page + 1, from) : null,
    todayHref,
    labels,
    picker: { kind: "list", value: mode === "from" ? from : page.today },
  });
}

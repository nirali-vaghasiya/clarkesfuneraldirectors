// src/lib/queries/eventsView.ts
import { addDays } from "@/lib/calendar";
import { getEvents } from "@/lib/queries/events";
import type { ViewState } from "@/lib/events-routes";
import type { EventsViewData } from "@/types/events";

const SHORT_CACHE = 300;
const MONTH_LIMIT = 100;

export async function getEventsForView({ view, search }: ViewState): Promise<EventsViewData> {
  if (view.kind === "month") {
    const page = await getEvents(
      { status: "all", search, month: view.month ?? "current", per_page: MONTH_LIMIT },
      SHORT_CACHE,
    );
    return { kind: "month", month: view.month ?? page.today.slice(0, 7), page };
  }

  if (view.kind === "day") {
    const page = await getEvents(
      { status: "all", search, date: view.day ?? "today", per_page: MONTH_LIMIT },
      SHORT_CACHE,
    );
    const day = view.day ?? page.today;
    // Two cheap checks decide if the bottom Previous Day / Next Day links are active
    const [before, after] = await Promise.all([
      getEvents({ status: "past", before: day, per_page: 1 }, SHORT_CACHE),
      getEvents({ status: "all", from: addDays(day, 1), per_page: 1 }, SHORT_CACHE),
    ]);
    return { kind: "day", day, page, hasBefore: before.total > 0, hasAfter: after.total > 0 };
  }

  const { mode, from, page: pageNumber } = view;
  const main = { search, page: pageNumber };

  if (mode === "past") {
    const before = from || undefined;
    return { kind: "list", mode, from, past: null, page: await getEvents({ ...main, status: "past", before }, SHORT_CACHE) };
  }
  if (mode === "from") {
    return { kind: "list", mode, from, past: null, page: await getEvents({ ...main, status: "all", from }, SHORT_CACHE) };
  }

  // Upcoming: first page also loads the latest past events (empty-state list and the back arrow)
  const [page, past] = await Promise.all([
    getEvents({ ...main, status: "upcoming" }, SHORT_CACHE),
    pageNumber === 1 ? getEvents({ search, status: "past", per_page: 5 }, SHORT_CACHE) : null,
  ]);
  return { kind: "list", mode, from, page, past };
}

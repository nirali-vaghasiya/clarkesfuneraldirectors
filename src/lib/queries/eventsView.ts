// src/lib/queries/eventsView.ts
import { getEvents } from "@/lib/queries/events";
import type { ViewState } from "@/lib/events-routes";
import type { EventsViewData } from "@/types/events";

const MONTH_LIMIT = 100;
const PAST_PREVIEW = 5;

// Every view is one request: the plugin adds the extras (past list, day neighbours) to the same answer
export async function getEventsForView({ view, search }: ViewState): Promise<EventsViewData> {
  if (view.kind === "month") {
    const page = await getEvents({ status: "all", search, month: view.month ?? "current", per_page: MONTH_LIMIT });
    return { kind: "month", month: view.month ?? page.today.slice(0, 7), page };
  }

  if (view.kind === "day") {
    const page = await getEvents({
      status: "all",
      search,
      date: view.day ?? "today",
      per_page: MONTH_LIMIT,
      neighbours: true,
    });
    return { kind: "day", day: view.day ?? page.today, page, hasBefore: !!page.has_before, hasAfter: !!page.has_after };
  }

  const { mode, from, page: pageNumber } = view;
  const main = { search, page: pageNumber };

  if (mode === "past") {
    const before = from || undefined;
    return { kind: "list", mode, from, past: null, page: await getEvents({ ...main, status: "past", before }) };
  }
  if (mode === "from") {
    return { kind: "list", mode, from, past: null, page: await getEvents({ ...main, status: "all", from }) };
  }

  // Upcoming: the first page also gets the latest past events (empty-state list and the back arrow)
  const page = await getEvents({ ...main, status: "upcoming", with_past: pageNumber === 1 ? PAST_PREVIEW : undefined });
  return { kind: "list", mode, from, page, past: page.past ?? null };
}

// src/lib/events-routes.ts
// URLs and query strings for the events views. Same shape as The Events Calendar.
import { DAY_RE, MONTH_RE, isRealDay } from "@/lib/calendar";

export const EVENTS_BASE = "/events";

export type EventsView =
  | { kind: "list"; mode: "upcoming" | "past" | "from"; from: string; page: number }
  | { kind: "month"; month: string | null }
  | { kind: "day"; day: string | null };

export type ViewState = { view: EventsView; search: string };

type SearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const PAGE_RE = /^[1-9]\d{0,3}$/;

// past | past/<date> | from/<date>, each with an optional page/<number>; page/<number> alone is upcoming
function parseListPath(segments: string[]): EventsView | null {
  const rest = [...segments];
  const mode = rest[0] === "past" || rest[0] === "from" ? rest[0] : "upcoming";
  if (mode !== "upcoming") rest.shift();
  const from = mode !== "upcoming" && isRealDay(rest[0] ?? "") ? (rest.shift() ?? "") : "";
  if (mode === "from" && !from) return null;

  if (rest.length === 0) return mode === "upcoming" ? null : { kind: "list", mode, from, page: 1 };
  if (rest.length !== 2 || rest[0] !== "page" || !PAGE_RE.test(rest[1])) return null;
  return { kind: "list", mode, from, page: Number(rest[1]) };
}

export function parseView(segments: string[] = [], sp: SearchParams = {}): ViewState | null {
  const search = first(sp["tribe-bar-search"]).trim();
  const [head, arg] = segments;

  const list = parseListPath(segments);
  if (list) return { search, view: list };

  // Old addresses with the date and page in the query (list/?eventDisplay=past&paged=2)
  if (segments.length === 0 || (head === "list" && segments.length === 1)) {
    const raw = first(sp["tribe-bar-date"]);
    const date = isRealDay(raw) ? raw : "";
    // With a date: "past" means events before it, anything else means events from it
    const mode = first(sp.eventDisplay) === "past" ? "past" : date ? "from" : "upcoming";
    const page = Math.max(parseInt(first(sp.paged), 10) || 1, 1);
    return { search, view: { kind: "list", mode, from: date, page } };
  }
  if (head === "month" && segments.length <= 2) {
    if (arg !== undefined && !MONTH_RE.test(arg)) return null;
    return { search, view: { kind: "month", month: arg ?? null } };
  }
  if (head === "day" && segments.length <= 2) {
    if (arg !== undefined && !isRealDay(arg)) return null;
    return { search, view: { kind: "day", day: arg ?? null } };
  }
  if (head === "today" && segments.length === 1) return { search, view: { kind: "day", day: null } };
  if (segments.length === 1 && DAY_RE.test(head) && isRealDay(head)) return { search, view: { kind: "day", day: head } };
  return null;
}

// Only a search needs a query, and only a search is answered by a function on each visit
const withSearch = (path: string, search: string) =>
  search ? `${path}?${new URLSearchParams({ "tribe-bar-search": search })}` : path;

export function listUrl(mode: "upcoming" | "past" | "from", search: string, page = 1, from = "") {
  const parts = [EVENTS_BASE];
  if (mode !== "upcoming") parts.push(mode);
  if (mode !== "upcoming" && from) parts.push(from);
  if (page > 1) parts.push("page", String(page));
  return withSearch(parts.join("/"), search);
}

export const monthUrl = (month: string | null, search: string) =>
  withSearch(month ? `${EVENTS_BASE}/month/${month}` : `${EVENTS_BASE}/month`, search);

export const dayUrl = (day: string | null, search: string) =>
  withSearch(day ? `${EVENTS_BASE}/day/${day}` : `${EVENTS_BASE}/day`, search);

// A day in the past lists the events before it. Today or later lists the events from it.
export function listUrlForDate(day: string, today: string, search: string) {
  return day >= today ? listUrl("from", search, 1, day) : listUrl("past", search, 1, day);
}

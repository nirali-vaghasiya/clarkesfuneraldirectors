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

export function parseView(segments: string[] = [], sp: SearchParams): ViewState | null {
  const search = first(sp["tribe-bar-search"]).trim();
  const [head, arg] = segments;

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

function withQuery(path: string, params: Record<string, string | number>, search: string) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) query.set(key, String(value));
  if (search) query.set("tribe-bar-search", search);
  const qs = query.toString();
  return qs ? `${path}?${qs}` : path;
}

export function listUrl(mode: "upcoming" | "past" | "from", search: string, page = 1, from = "") {
  const params: Record<string, string | number> = {};
  if (mode === "past") params.eventDisplay = "past";
  if (mode === "past" && from) params["tribe-bar-date"] = from;
  if (mode === "from" && from) {
    params["tribe-bar-date"] = from;
    params.eventDisplay = "list";
  }
  if (page > 1) params.paged = page;
  const plain = Object.keys(params).length === 0 && !search;
  return withQuery(plain ? EVENTS_BASE : `${EVENTS_BASE}/list`, params, search);
}

export const monthUrl = (month: string | null, search: string) =>
  withQuery(month ? `${EVENTS_BASE}/month/${month}` : `${EVENTS_BASE}/month`, {}, search);

export const dayUrl = (day: string | null, search: string) =>
  withQuery(day ? `${EVENTS_BASE}/day/${day}` : `${EVENTS_BASE}/day`, {}, search);

// A day in the past lists the events before it. Today or later lists the events from it.
export function listUrlForDate(day: string, today: string, search: string) {
  return day >= today ? listUrl("from", search, 1, day) : listUrl("past", search, 1, day);
}

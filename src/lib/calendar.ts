// src/lib/calendar.ts
// Date helpers on plain "YYYY-MM-DD" and "YYYY-MM" strings. All maths is UTC, so no timezone drift.
import type { EventSummary } from "@/types/events";

export const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
export const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

const pad = (n: number) => String(n).padStart(2, "0");
const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
const toDay = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export function isRealDay(value: string) {
  return DAY_RE.test(value) && toDay(toDate(value)) === value;
}

export function addDays(day: string, n: number) {
  const d = toDate(day);
  d.setUTCDate(d.getUTCDate() + n);
  return toDay(d);
}

export function addMonths(month: string, n: number) {
  const d = toDate(`${month}-01`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return toDay(d).slice(0, 7);
}

const format = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(toDate(day));

export const formatMonth = (month: string) => format(`${month}-01`, { month: "long", year: "numeric" });
export const formatDay = (day: string) =>
  format(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const formatLongDate = (day: string) => format(day, { day: "numeric", month: "long", year: "numeric" });

// Short weekday names, starting on the site's first day of the week (0 = Sunday)
export function weekdayNames(weekStart: number) {
  // 2023-01-01 is a Sunday
  return Array.from({ length: 7 }, (_, i) => format(addDays("2023-01-01", (weekStart + i) % 7), { weekday: "short" }));
}

// Weeks of 7 day strings that cover the whole month
export function monthWeeks(month: string, weekStart: number) {
  const first = `${month}-01`;
  const offset = (toDate(first).getUTCDay() - weekStart + 7) % 7;
  const gridStart = addDays(first, -offset);
  const weeks: string[][] = [];
  for (let w = 0; w < 6; w++) {
    const week = Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d));
    if (w > 0 && week[0].slice(0, 7) !== month) break;
    weeks.push(week);
  }
  return weeks;
}

// Multi-day events show on every day they cover
export function eventOnDay(event: EventSummary, day: string) {
  return event.start.slice(0, 10) <= day && event.end.slice(0, 10) >= day;
}

const ordinal = (n: number) => {
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10 > 3 ? 0 : n % 10]}`;
};

// "15th January 2015", the same style as the event dates in WordPress
export const formatOrdinalDate = (day: string) =>
  `${ordinal(Number(day.slice(8, 10)))} ${format(day, { month: "long", year: "numeric" })}`;

export const weekdayShort = (day: string) => format(day, { weekday: "short" });

export const monthShort = (month: string) => format(`${month}-01`, { month: "short" });

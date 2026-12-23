// src/lib/site-day.ts
// Today's date where the funeral home is, and how long that date stays true
const TIME_ZONE = "Europe/Dublin";
const DAY_SECONDS = 60 * 60 * 24;

export function siteDay(now = new Date()): string {
  // en-CA writes dates as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);
}

export function secondsToMidnight(now = new Date()): number {
  const time = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, timeStyle: "medium" }).format(now);
  const [hours, minutes, seconds] = time.split(":").map(Number);
  // At least one minute, so a page made just before midnight is not remade in a loop
  return Math.max(DAY_SECONDS - (hours * 3600 + minutes * 60 + seconds), 60);
}

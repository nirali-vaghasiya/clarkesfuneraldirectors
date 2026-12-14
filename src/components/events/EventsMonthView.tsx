// src/components/events/EventsMonthView.tsx
import Link from "next/link";
import { monthWeeks, weekdayNames } from "@/lib/calendar";
import { dayUrl } from "@/lib/events-routes";
import { VISIBLE_LANES, layoutWeek } from "@/lib/monthLayout";
import MonthEventBar from "./MonthEventBar";
import type { EventSummary } from "@/types/events";

type Props = { month: string; events: EventSummary[]; weekStart: number; today: string; search: string };

const DAY_NUMBER_REM = 2.5;
const LANE_REM = 1.5;

export default function EventsMonthView({ month, events, weekStart, today, search }: Props) {
  return (
    <div className="mt-6 overflow-x-auto md:overflow-visible">
      <div role="grid" aria-label="Events calendar" className="min-w-160 md:min-w-0">
        <div role="row" className="grid grid-cols-7">
          {weekdayNames(weekStart).map((name) => (
            <div key={name} role="columnheader" className="border p-2 text-sm font-semibold">
              {name}
            </div>
          ))}
        </div>

        {monthWeeks(month, weekStart).map((week) => {
          const { segments, hidden, laneCount } = layoutWeek(week, events);
          // Rows grow with the number of event lines, with room for the day number
          const minHeight = Math.max(7, DAY_NUMBER_REM + laneCount * LANE_REM + 0.5);

          return (
            <div key={week[0]} role="row" className="relative grid grid-cols-7" style={{ minHeight: `${minHeight}rem` }}>
              {week.map((day) => (
                <div
                  key={day}
                  role="gridcell"
                  className={`border p-2 ${day.slice(0, 7) === month ? "" : "bg-gray-50 text-gray-400"}`}
                >
                  <Link
                    href={dayUrl(day, search)}
                    aria-current={day === today ? "date" : undefined}
                    className={day === today ? "font-bold" : ""}
                  >
                    {Number(day.slice(8))}
                  </Link>
                </div>
              ))}

              <div
                className="pointer-events-none absolute inset-x-0 grid grid-cols-7 gap-y-0.5"
                style={{ top: `${DAY_NUMBER_REM}rem`, gridAutoRows: `${LANE_REM - 0.125}rem` }}
              >
                {segments.map((seg) => (
                  <MonthEventBar key={`${seg.event.id}-${week[0]}`} seg={seg} />
                ))}

                {hidden.map((count, col) =>
                  count > 0 ? (
                    <Link
                      key={week[col]}
                      href={dayUrl(week[col], search)}
                      className="pointer-events-auto px-2 text-xs"
                      style={{ gridColumn: col + 1, gridRow: VISIBLE_LANES + 1 }}
                    >
                      + {count} more
                    </Link>
                  ) : null,
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

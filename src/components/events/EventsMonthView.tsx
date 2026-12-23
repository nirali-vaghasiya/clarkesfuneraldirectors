// src/components/events/EventsMonthView.tsx
import Link from "next/link";
import { monthWeeks, weekdayNames } from "@/lib/calendar";
import { dayUrl } from "@/lib/events-routes";
import { VISIBLE_LANES, layoutWeek } from "@/lib/monthLayout";
import MonthEventBar from "./MonthEventBar";
import type { EventSummary } from "@/types/events";
import styles from "./EventsMonth.module.css";

type Props = { month: string; events: EventSummary[]; weekStart: number; today: string; search: string };

const DAY_NUMBER_REM = 2.5;
const LANE_REM = 1.5;

export default function EventsMonthView({ month, events, weekStart, today, search }: Props) {
  return (
    <div className={styles.scroll}>
      <div role="grid" aria-label="Events calendar" className={styles.grid}>
        <div role="row" className={styles.week}>
          {weekdayNames(weekStart).map((name) => (
            <div key={name} role="columnheader" className={styles.head}>
              {name}
            </div>
          ))}
        </div>

        {monthWeeks(month, weekStart).map((week) => {
          const { segments, hidden, laneCount } = layoutWeek(week, events);
          // Rows grow with the number of event lines, with room for the day number
          const minHeight = Math.max(7, DAY_NUMBER_REM + laneCount * LANE_REM + 0.5);

          return (
            <div key={week[0]} role="row" className={styles.week} style={{ minHeight: `${minHeight}rem` }}>
              {week.map((day) => (
                <div
                  key={day}
                  role="gridcell"
                  className={day.slice(0, 7) === month ? styles.day : `${styles.day} ${styles.dayOther}`}
                >
                  <Link
                    prefetch={false}
                    rel="nofollow"
                    href={dayUrl(day, search)}
                    aria-current={day === today ? "date" : undefined}
                    className={day === today ? `${styles.dayLink} ${styles.dayToday}` : styles.dayLink}
                  >
                    {Number(day.slice(8))}
                  </Link>
                </div>
              ))}

              <div
                className={styles.lanes}
                style={{ top: `${DAY_NUMBER_REM}rem`, gridAutoRows: `${LANE_REM - 0.125}rem` }}
              >
                {segments.map((seg) => (
                  <MonthEventBar key={`${seg.event.id}-${week[0]}`} seg={seg} />
                ))}

                {hidden.map((count, col) =>
                  count > 0 ? (
                    <Link
                      prefetch={false}
                      rel="nofollow"
                      key={week[col]}
                      href={dayUrl(week[col], search)}
                      className={styles.more}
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

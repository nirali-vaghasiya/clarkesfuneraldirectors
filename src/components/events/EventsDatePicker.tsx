// src/components/events/EventsDatePicker.tsx
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { addMonths, formatMonth, monthWeeks, weekdayNames } from "@/lib/calendar";
import { dayUrl, listUrlForDate, monthUrl } from "@/lib/events-routes";
import styles from "./EventsMenus.module.css";
import MonthPickerPanel from "./MonthPickerPanel";

type Props = {
  title: string;
  kind: "list" | "month" | "day";
  value: string;
  today: string;
  weekStart: number;
  search: string;
};

function hrefFor(kind: Props["kind"], day: string, today: string, search: string) {
  if (kind === "month") return monthUrl(day.slice(0, 7), search);
  if (kind === "day") return dayUrl(day, search);
  return listUrlForDate(day, today, search);
}

export default function EventsDatePicker({ title, kind, value, today, weekStart, search }: Props) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(value.slice(0, 7));
  const box = useRef<HTMLDivElement>(null);

  // Close on Escape or a click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={box} className={styles.wrap}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => {
          setMonth(value.slice(0, 7));
          setOpen((o) => !o);
        }}
        className={styles.title}
      >
        {title} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>

      {open && kind === "month" && (
        <MonthPickerPanel value={value} today={today} search={search} onPick={() => setOpen(false)} />
      )}

      {open && kind !== "month" && (
        <div role="dialog" aria-label="Choose a date" className={styles.panel}>
          <div className={styles.panelHead}>
            <button type="button" className={styles.step} aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}>
              &lsaquo;
            </button>
            <span>{formatMonth(month)}</span>
            <button type="button" className={styles.step} aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}>
              &rsaquo;
            </button>
          </div>
          <table className={styles.calendar}>
            <thead>
              <tr>
                {weekdayNames(weekStart).map((name) => (
                  <th key={name} scope="col">
                    {name.slice(0, 2)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthWeeks(month, weekStart).map((week) => (
                <tr key={week[0]}>
                  {week.map((day) => (
                    <td key={day}>
                      <Link
                        prefetch={false}
                        rel="nofollow"
                        href={hrefFor(kind, day, today, search)}
                        onClick={() => setOpen(false)}
                        aria-current={day === today ? "date" : undefined}
                        className={[
                          styles.cell,
                          day.slice(0, 7) !== month && styles.cellOther,
                          day === today && styles.cellToday,
                          day === value && styles.cellSelected,
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        {Number(day.slice(8))}
                      </Link>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

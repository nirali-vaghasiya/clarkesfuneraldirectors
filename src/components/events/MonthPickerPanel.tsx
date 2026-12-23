// src/components/events/MonthPickerPanel.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { monthShort } from "@/lib/calendar";
import { monthUrl } from "@/lib/events-routes";
import styles from "./EventsMenus.module.css";

type Props = { value: string; today: string; search: string; onPick: () => void };

const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));

// Twelve months and a year switcher, like the month view picker in WordPress
export default function MonthPickerPanel({ value, today, search, onPick }: Props) {
  const [year, setYear] = useState(Number(value.slice(0, 4)));

  return (
    <div role="dialog" aria-label="Choose a month" className={styles.panel}>
      <div className={styles.panelHead}>
        <button type="button" className={styles.step} aria-label="Previous year" onClick={() => setYear(year - 1)}>
          &lsaquo;
        </button>
        <span>{year}</span>
        <button type="button" className={styles.step} aria-label="Next year" onClick={() => setYear(year + 1)}>
          &rsaquo;
        </button>
      </div>
      <ul className={styles.months}>
        {MONTHS.map((mm) => {
          const month = `${year}-${mm}`;
          return (
            <li key={mm}>
              <Link
                prefetch={false}
                rel="nofollow"
                href={monthUrl(month, search)}
                onClick={onPick}
                aria-current={month === today.slice(0, 7) ? "date" : undefined}
                className={[
                  styles.cell,
                  month === today.slice(0, 7) && styles.cellToday,
                  month === value && styles.cellSelected,
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {monthShort(month)}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

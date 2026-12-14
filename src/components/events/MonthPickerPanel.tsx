// src/components/events/MonthPickerPanel.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { monthShort } from "@/lib/calendar";
import { monthUrl } from "@/lib/events-routes";

type Props = { value: string; today: string; search: string; onPick: () => void };

const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));

// Twelve months and a year switcher, like the month view picker in WordPress
export default function MonthPickerPanel({ value, today, search, onPick }: Props) {
  const [year, setYear] = useState(Number(value.slice(0, 4)));

  return (
    <div role="dialog" aria-label="Choose a month" className="absolute left-0 z-10 mt-2 w-72 border bg-white p-3">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous year" onClick={() => setYear(year - 1)}>
          &lsaquo;
        </button>
        <span>{year}</span>
        <button type="button" aria-label="Next year" onClick={() => setYear(year + 1)}>
          &rsaquo;
        </button>
      </div>
      <ul className="mt-2 grid grid-cols-4 gap-1 text-center text-sm">
        {MONTHS.map((mm) => {
          const month = `${year}-${mm}`;
          return (
            <li key={mm}>
              <Link
                href={monthUrl(month, search)}
                onClick={onPick}
                aria-current={month === today.slice(0, 7) ? "date" : undefined}
                className={`block py-2 ${month === value ? "bg-gray-200" : ""} ${
                  month === today.slice(0, 7) ? "font-bold" : ""
                }`}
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

// src/components/events/CalendarMenu.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import type { CalendarLink } from "@/types/events";

// links can be missing while the WordPress plugin is older than the frontend
type Props = { label: string; links?: CalendarLink[] };

// Calendar apps open in a new tab; webcal and .ics links hand over to the app
const opensInTab = (url: string) => url.startsWith("https://") && !url.includes("ical=1");

export default function CalendarMenu({ label, links = [] }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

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

  const usable = links.filter((link) => link.url);
  if (usable.length === 0) return null;

  return (
    <div ref={box} className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="border px-4 py-2"
      >
        {label} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <ul className="absolute left-0 z-10 mt-1 min-w-full border bg-white py-1">
          {usable.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                {...(opensInTab(link.url) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap px-4 py-2 text-sm"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

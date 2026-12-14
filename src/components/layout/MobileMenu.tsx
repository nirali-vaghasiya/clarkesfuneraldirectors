// src/components/layout/MobileMenu.tsx
"use client";

import { useEffect, useState } from "react";
import { MobileMenuPanel } from "@/components/layout/MobileMenuPanel";
import type { LinkItem } from "@/types/site";

interface MobileMenuProps {
  items: LinkItem[];
  externalLink?: LinkItem;
}

export function MobileMenu({ items, externalLink }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar = "h-0.5 w-5 rounded-full bg-current transition duration-300 motion-reduce:transition-none";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-11 items-center gap-2.5 rounded-full px-4 text-sm font-semibold text-primary-alt transition-colors duration-300"
      >
        <span aria-hidden="true" className="flex flex-col gap-1">
          <span className={`${bar} ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`${bar} ${open ? "opacity-0" : ""}`} />
          <span className={`${bar} ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </span> 
      </button>

      <MobileMenuPanel open={open} items={items} externalLink={externalLink} onNavigate={() => setOpen(false)} />
    </div>
  );
}

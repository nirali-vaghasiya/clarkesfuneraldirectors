// src/components/layout/DesktopNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LinkItem } from "@/types/site";

export function DesktopNav({ items }: { items: LinkItem[] }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1 xl:gap-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                // Tint rises from below and a line grows from the centre
                className={`relative isolate block overflow-hidden rounded-lg px-2.5 py-2.5 text-sm font-semibold transition-all duration-300 after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-center after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-primary-deep hover:before:translate-y-0 hover:after:scale-x-100 xl:px-3.5 xl:after:inset-x-3.5 motion-reduce:before:transition-none motion-reduce:after:transition-none ${
                  active ? "text-primary-deep after:scale-x-100" : "text-muted after:scale-x-0"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

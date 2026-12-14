// src/components/ui/LightboxThumbs.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/types/gallery";

interface LightboxThumbsProps {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
}

export function LightboxThumbs({ items, index, onChange }: LightboxThumbsProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [index]);

  return (
    // w-fit with mx-auto centres the row but still lets it scroll on small screens
    <div className="shrink-0 overflow-x-auto [scrollbar-width:none] border-t border-border bg-bg-alt py-2 [@media(max-height:30rem)]:hidden">
      <ul className="mx-auto flex w-fit gap-2 p-1">
        {items.map((item, position) => (
          <li key={item.title}>
            <button
              type="button"
              ref={position === index ? activeRef : undefined}
              onClick={() => onChange(position)}
              aria-label={item.title}
              aria-current={position === index}
              className="relative block h-12 w-20 cursor-pointer overflow-hidden rounded-lg border border-border bg-bg opacity-70 ring-accent transition hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:ring-2"
            >
              <Image src={item.image.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

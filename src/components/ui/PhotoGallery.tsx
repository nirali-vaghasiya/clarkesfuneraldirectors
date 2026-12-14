// src/components/ui/PhotoGallery.tsx
"use client";

import { useState } from "react";
import { GalleryCard } from "@/components/ui/GalleryCard";
import { Lightbox } from "@/components/ui/Lightbox";
import type { GalleryItem } from "@/types/gallery";

export function PhotoGallery({ items }: { items: GalleryItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      {/* Flex, not grid, so a short last row stays centred */}
      <ul className="flex flex-wrap justify-center gap-5 lg:gap-7">
        {items.map((item, index) => (
          <li key={item.title} className="w-full max-w-md sm:w-[calc(50%-0.625rem)] sm:max-w-none lg:w-[calc(33.333%-1.2rem)] xl:w-[calc(25%-1.35rem)]">
            <GalleryCard item={item} onOpen={() => setOpenIndex(index)} />
          </li>
        ))}
      </ul>
      {openIndex !== null && <Lightbox items={items} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />}
    </>
  );
}

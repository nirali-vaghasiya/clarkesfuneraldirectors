// src/components/ui/GalleryCard.tsx
import Image from "next/image";
import type { GalleryItem } from "@/types/gallery";
import { H3 } from "@/lib/typography";

export function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-bg text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-soft hover:shadow-xl motion-reduce:transform-none"
    >
      {/* Capped at 300px, the smallest original, so no photo is ever enlarged */}
      <span className="block w-full p-3">
        <span className="relative mx-auto block aspect-video w-full max-w-75 overflow-hidden rounded-2xl">
          <Image src={item.image.src} alt="" fill sizes="300px" unoptimized={item.image.width <= 300} className="object-cover" />
        </span>
      </span>
      <span className="flex grow flex-col items-center justify-center gap-2 border-t border-border px-4 py-5">
        <span className={`${H3} font-semibold text-ink-dark`}>{item.title}</span>
        <span aria-hidden="true" className="h-px w-10 bg-accent transition-all duration-300 group-hover:w-20" />
      </span>
    </button>
  );
}

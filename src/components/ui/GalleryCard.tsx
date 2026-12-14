// src/components/ui/GalleryCard.tsx
import Image from "next/image";
import type { GalleryItem } from "@/types/gallery";

export function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-bg text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-soft hover:shadow-xl motion-reduce:transform-none"
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-bg">
        <Image
          src={item.image.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 340px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </span>
      <span className="flex grow flex-col items-center justify-center gap-2 border-t border-border px-4 py-5">
        <span className="font-serif text-2xl leading-tight font-semibold text-ink-dark">{item.title}</span>
        <span aria-hidden="true" className="h-px w-10 bg-accent transition-all duration-300 group-hover:w-20" />
      </span>
    </button>
  );
}

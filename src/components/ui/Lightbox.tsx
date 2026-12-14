// src/components/ui/Lightbox.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ChevronIcon } from "@/components/ui/ChevronIcon";
import { LightboxThumbs } from "@/components/ui/LightboxThumbs";
import { useSwipe } from "@/hooks/useSwipe";
import type { GalleryItem } from "@/types/gallery";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const ROUND = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-bg/30 text-bg transition hover:bg-bg hover:text-ink-dark";

export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = items[index];
  const step = (by: 1 | -1) => onChange((index + by + items.length) % items.length);
  const swipe = useSwipe(step);

  useEffect(() => {
    // showModal gives focus trapping and Escape for free
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  const handleKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  // Closing through the dialog returns focus to the card that opened it
  const close = () => dialogRef.current?.close();

  return (
    <dialog ref={dialogRef} onClose={onClose} onKeyDown={handleKey} aria-label={item.title} className="m-0 h-dvh max-h-none w-full max-w-none bg-ink-dark p-0 text-bg backdrop:bg-transparent">
      <div className="flex h-full flex-col gap-3 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm tracking-widest" aria-live="polite">
            {index + 1} / {items.length}
          </p>
          <button type="button" onClick={close} aria-label="Close" className={`${ROUND} text-2xl leading-none`}>
            ×
          </button>
        </div>

        {/* A click on the empty space around the photo closes the gallery */}
        <div {...swipe} onClick={(event) => event.target === event.currentTarget && close()} className="flex min-h-0 grow items-center justify-center gap-4">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${ROUND} max-md:hidden`}>
            <ChevronIcon className="rotate-180" />
          </button>
          <figure key={index} className="flex max-h-full min-h-0 w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-bg motion-safe:animate-rise motion-safe:[animation-duration:0.35s]">
            <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(min-width: 768px) 672px, 100vw" loading="eager" className="aspect-video h-auto min-h-0 w-full object-cover [@media(max-height:30rem)]:object-contain" />
            <figcaption className="border-t border-border px-4 py-3 text-center font-serif text-2xl font-semibold text-ink-dark lg:text-3xl">{item.title}</figcaption>
          </figure>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${ROUND} max-md:hidden`}>
            <ChevronIcon />
          </button>
        </div>

        <div className="flex justify-center gap-6 md:hidden">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={ROUND}>
            <ChevronIcon className="rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={ROUND}>
            <ChevronIcon />
          </button>
        </div>

        <LightboxThumbs items={items} index={index} onChange={onChange} />
      </div>
    </dialog>
  );
}

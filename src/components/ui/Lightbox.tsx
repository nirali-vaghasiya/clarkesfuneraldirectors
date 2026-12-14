// src/components/ui/Lightbox.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ChevronIcon } from "@/components/ui/ChevronIcon";
import { LightboxThumbs } from "@/components/ui/LightboxThumbs";
import { useSwipe } from "@/hooks/useSwipe";
import type { GalleryItem } from "@/types/gallery";
import { H3 } from "@/lib/typography";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const ROUND = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-bg text-ink-dark transition hover:border-accent-deep hover:bg-accent-deep hover:text-bg";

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
    // The panel fills the dialog, so a click on the dialog itself is a click on the overlay
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKey}
      onClick={(event) => event.target === event.currentTarget && close()}
      aria-label={item.title}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-4xl flex-col overflow-hidden rounded-3xl bg-bg p-0 text-ink shadow-2xl backdrop:bg-ink-dark/85 backdrop:backdrop-blur-sm open:flex motion-safe:animate-rise motion-safe:[animation-duration:0.3s]"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border py-3 pr-3 pl-5">
        <div className="min-w-0" aria-live="polite">
          <h2 className={`${H3} text-ink-dark`}>{item.title}</h2>
          <p className="text-xs tracking-widest text-muted">
            {index + 1} / {items.length}
          </p>
        </div>
        <button type="button" onClick={close} aria-label="Close" className={`${ROUND} text-2xl leading-none`}>
          ×
        </button>
      </div>

      <div {...swipe} className="flex h-80 min-h-0 items-center justify-center gap-4 px-3 py-3 sm:h-104 md:px-5">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${ROUND} max-md:hidden`}>
          <ChevronIcon className="rotate-180" />
        </button>
        {/* Width and height stay auto: the photo can shrink to fit but is never enlarged */}
        <div className="flex h-full min-w-0 grow items-center justify-center">
          <Image key={index} src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes={`${item.image.width}px`} unoptimized={item.image.width <= 300} loading="eager" className="h-auto max-h-full w-auto max-w-full rounded-xl" />
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${ROUND} max-md:hidden`}>
          <ChevronIcon />
        </button>
      </div>

      <div className="flex shrink-0 justify-center gap-6 pb-3 md:hidden">
        <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={ROUND}>
          <ChevronIcon className="rotate-180" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label="Next photo" className={ROUND}>
          <ChevronIcon />
        </button>
      </div>

      <LightboxThumbs items={items} index={index} onChange={onChange} />
    </dialog>
  );
}

// src/components/about/HistoryPhotos.tsx
import Image from "next/image";
import type { ContentImage } from "@/types/home";

export function HistoryPhotos({ images }: { images: ContentImage[] }) {
  return (
    // Two portraits side by side, then the wide photo underneath
    <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-5 lg:sticky lg:top-36">
      {images.map((image) => {
        const wide = image.width > image.height;
        return (
          <div key={image.src} className={`group relative overflow-hidden rounded-2xl border border-border bg-bg shadow-lg ${wide ? "col-span-2 aspect-[7/5]" : "aspect-[3/4]"}`}>
            <Image src={image.src} alt={image.alt} fill sizes={wide ? "(min-width: 640px) 576px, 100vw" : "(min-width: 640px) 288px, 50vw"} className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none" />
          </div>
        );
      })}
    </div>
  );
}

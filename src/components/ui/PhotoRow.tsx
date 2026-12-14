// src/components/ui/PhotoRow.tsx
import Image from "next/image";
import type { ContentImage } from "@/types/home";

export function PhotoRow({ images }: { images: ContentImage[] }) {
  return (
    // On wide screens the photo under the pointer opens up to show all of it
    <div className="mt-12 flex flex-col gap-3 lg:mt-16 lg:h-72 lg:flex-row">
      {images.map((image) => (
        <div key={image.src} className="group relative aspect-video overflow-hidden sm:aspect-[12/5] rounded-3xl shadow-lg lg:aspect-auto lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-out lg:hover:grow-[2.4] motion-reduce:transition-none">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-3 rounded-2xl border border-bg/0 transition-colors duration-700 group-hover:border-bg/70" />
        </div>
      ))}
    </div>
  );
}

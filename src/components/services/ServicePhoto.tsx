// src/components/services/ServicePhoto.tsx
import Image from "next/image";
import type { ContentImage } from "@/types/home";

export function ServicePhoto({ image, note }: { image: ContentImage; note: string }) {
  return (
    // Fills the whole left side; the closing note sits on a dark fade at the bottom
    <div className="relative isolate flex min-h-[28rem] items-end overflow-hidden bg-black lg:min-h-full">
      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 80vw, 160vw" className="-z-20 object-cover object-[80%_center] motion-safe:animate-zoom" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/40 via-45% to-transparent to-75%" />
      <p className="px-5 pt-40 pb-8 font-serif text-xl leading-8 font-semibold text-bg italic sm:px-10 lg:px-14 lg:pb-14 lg:text-2xl lg:leading-10">{note}</p>
    </div>
  );
}

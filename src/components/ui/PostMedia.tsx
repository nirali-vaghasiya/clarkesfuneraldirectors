// src/components/ui/PostMedia.tsx
import Image from "next/image";
import { MusicIcon } from "@/components/ui/MusicIcon";
import { Ornament } from "@/components/ui/Ornament";
import type { ContentImage } from "@/types/home";

interface PostMediaProps {
  title: string;
  image?: ContentImage;
  videoSrc?: string;
  isAudio?: boolean;
  sizes: string;
  // The main photo of a page loads first
  eager?: boolean;
}

// Video, else photo, else a music note for audio, else a quiet panel so cards stay level
export function PostMedia({ title, image, videoSrc, isAudio = false, sizes, eager = false }: PostMediaProps) {
  return (
    <div className="relative aspect-video overflow-hidden bg-tint">
      {videoSrc ? (
        <iframe src={videoSrc} title={`Video: ${title}`} loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen className="size-full border-0" />
      ) : image ? (
        <Image src={image.src} alt={image.alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none" />
      ) : (
        <span aria-hidden="true" className="flex size-full items-center justify-center">
          {isAudio ? (
            <span className="flex size-20 items-center justify-center rounded-full border border-accent-soft bg-bg text-accent-deep shadow-md">
              <MusicIcon className="size-9" />
            </span>
          ) : (
            <Ornament />
          )}
        </span>
      )}
    </div>
  );
}

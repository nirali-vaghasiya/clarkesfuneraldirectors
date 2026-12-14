// src/components/ui/SubHero.tsx
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { ContentImage } from "@/types/home";

interface SubHeroProps {
  title: string;
  text?: string;
  image: ContentImage;
  // Which part of the photo stays in view when it is cropped
  imagePosition?: string;
}

export function SubHero({ title, text, image, imagePosition = "object-center" }: SubHeroProps) {
  return (
    <section className="relative isolate flex min-h-80 items-end overflow-hidden bg-black md:h-80 md:items-center lg:h-96">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className={`-z-20 object-cover ${imagePosition}`} />
      {/* Black fade behind the text: from below on phones, from the left on wider screens */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/50 to-transparent md:bg-linear-to-r md:from-black/80 md:via-black/45 md:to-transparent md:to-75%" />

      <Container className="pt-28 pb-8 md:py-0">
        <div className="md:max-w-md lg:max-w-lg">
          <h1 className="font-serif text-4xl leading-tight text-bg text-shadow-md motion-safe:animate-rise lg:text-6xl">{title}</h1>
          {text && <p className="mt-4 text-base leading-7 font-semibold text-bg text-shadow-md motion-safe:animate-rise motion-safe:[animation-delay:0.2s]">{text}</p>}
        </div>
      </Container>
    </section>
  );
}

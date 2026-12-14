// src/components/ui/SubHero.tsx
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Ornament } from "@/components/ui/Ornament";
import type { ContentImage } from "@/types/home";
import { BODY, H1 } from "@/lib/typography";

interface SubHeroProps {
  title: string;
  text?: string;
  image: ContentImage;
  // Which part of the photo stays in view when it is cropped
  imagePosition?: string;
}

export function SubHero({ title, text, image, imagePosition = "object-center" }: SubHeroProps) {
  return (
    <section className="relative isolate flex min-h-72 items-center justify-center overflow-hidden border-b-4 border-primary bg-black text-center md:h-80 lg:h-96">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className={`-z-20 object-cover ${imagePosition}`} />
      {/* Even dark layer keeps the text readable and hides the softness of small photos */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/60" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink-dark/80 via-transparent to-black/30" />

      <Container className="py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <h1 className="font-serif text-4xl leading-tight text-bg text-shadow-md motion-safe:animate-rise lg:text-6xl">{title}</h1>
          <Ornament light className="mt-5 motion-safe:animate-rise motion-safe:[animation-delay:0.15s]" />
          {text && <p className="mt-5 max-w-2xl text-base leading-7 font-semibold text-bg text-shadow-md motion-safe:animate-rise motion-safe:[animation-delay:0.3s] lg:text-lg">{text}</p>}
        </div>
      </Container>
    </section>
  );
}

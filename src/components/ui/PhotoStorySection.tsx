// src/components/ui/PhotoStorySection.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DotSpotlight } from "@/components/ui/DotSpotlight";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Ornament } from "@/components/ui/Ornament";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { PhotoRow } from "@/components/ui/PhotoRow";
import type { ContentImage } from "@/types/home";
import type { LinkItem } from "@/types/site";

interface PhotoStorySectionProps {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  images: ContentImage[];
  link?: LinkItem;
}

export function PhotoStorySection({ eyebrow, title, paragraphs, images, link }: PhotoStorySectionProps) {
  return (
    <section className="relative isolate bg-linear-to-br from-tint via-bg-alt to-tint py-14 lg:py-24">
      <DotSpotlight />
      <Container>
        {/* Heading on one side, the story on the other */}
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            {eyebrow && <Eyebrow className="mb-4 text-accent-deep">{eyebrow}</Eyebrow>}
            <h2 className="font-serif text-4xl text-ink-dark min-[430px]:text-5xl lg:text-7xl">{title}</h2>
            <Ornament className="mt-5" />
            {link && <ButtonLink href={link.href} className="mt-8 hidden lg:inline-flex">{link.label}</ButtonLink>}
          </div>
          <Paragraphs items={paragraphs} className="lg:text-lg lg:leading-9" />
        </div>
        <PhotoRow images={images} />
        {link && <ButtonLink href={link.href} className="mt-8 lg:hidden">{link.label}</ButtonLink>}
      </Container>
    </section>
  );
}

// src/components/ui/CollageStorySection.tsx
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { PhotoCollage } from "@/components/ui/PhotoCollage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ContentImage } from "@/types/home";
import { BODY } from "@/lib/typography";

interface CollageStorySectionProps {
  title: string;
  paragraphs: string[];
  images: ContentImage[];
}

export function CollageStorySection({ title, paragraphs, images }: CollageStorySectionProps) {
  return (
    <section className="relative isolate bg-bg py-14 lg:py-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <MovingBackground />
      </div>
      <Container>
        {title && <SectionHeading title={title} />}
        <div className={`mt-10 grid gap-12 lg:mt-16 lg:items-start lg:gap-20 ${images.length ? "lg:grid-cols-[1fr_1.15fr]" : "mx-auto max-w-3xl"}`}>
          {images.length > 0 && <PhotoCollage images={images} />}
          {/* A thin line with a diamond at the start of each part of the story */}
          <ol className="space-y-10 border-l border-accent-soft lg:space-y-14">
            {paragraphs.map((text) => (
              <li key={text} className="relative pl-6 sm:pl-10">
                <span aria-hidden="true" className="absolute top-2.5 -left-1.5 size-3 rotate-45 border border-accent bg-bg" />
                <p className={`${BODY} break-words text-muted`}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

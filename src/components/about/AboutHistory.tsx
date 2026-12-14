// src/components/about/AboutHistory.tsx
import { PhotoCollage } from "@/components/ui/PhotoCollage";
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { StoryText } from "@/components/ui/StoryText";
import type { AboutContent } from "@/types/about";

export function AboutHistory({ history }: { history: NonNullable<AboutContent["history"]> }) {
  const { title, paragraphs, images } = history;

  return (
    <section className="relative isolate overflow-hidden bg-bg py-14 lg:py-24">
      <MovingBackground />
      <Container className={`grid gap-10 lg:items-start lg:gap-16 ${images.length ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
        <div>
          <StoryText title={title} paragraphs={paragraphs} />
        </div>
        {images.length > 0 && <PhotoCollage images={images} />}
      </Container>
    </section>
  );
}

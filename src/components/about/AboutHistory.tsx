// src/components/about/AboutHistory.tsx
import { HistoryPhotos } from "@/components/about/HistoryPhotos";
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { StoryText } from "@/components/ui/StoryText";
import type { AboutContent } from "@/types/about";

export function AboutHistory({ history }: { history: AboutContent["history"] }) {
  const { title, paragraphs, images } = history;

  return (
    <section className="relative isolate overflow-hidden bg-bg py-14 lg:py-24">
      <MovingBackground />
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
        <div>
          <StoryText title={title} paragraphs={paragraphs} />
        </div>
        <HistoryPhotos images={images} />
      </Container>
    </section>
  );
}

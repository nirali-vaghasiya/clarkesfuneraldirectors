// src/components/about/AboutServiceRoom.tsx
import { Container } from "@/components/ui/Container";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { NumberedCards } from "@/components/ui/NumberedCards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AboutSection } from "@/types/about";

export function AboutServiceRoom({ serviceRoom }: { serviceRoom: AboutSection }) {
  const { title, paragraphs } = serviceRoom;

  return (
    <section className="relative isolate overflow-hidden bg-bg pt-14 lg:pt-24 pb-10">
      <MovingBackground />
      <Container>
        <SectionHeading title={title} />
        {/* One card for each paragraph keeps the long story easy to read */}
        <NumberedCards items={paragraphs} className="lg:grid-cols-3" />
      </Container>
    </section>
  );
}

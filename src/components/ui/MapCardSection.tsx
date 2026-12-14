// src/components/ui/MapCardSection.tsx
import { Container } from "@/components/ui/Container";
import { MapCard } from "@/components/ui/MapCard";
import { MovingBackground } from "@/components/ui/MovingBackground";
import type { Church } from "@/types/church";

interface MapCardSectionProps {
  linkLabel: string;
  items: Church[];
}

export function MapCardSection({ linkLabel, items }: MapCardSectionProps) {
  return (
    // No bottom padding: the footer already adds the same space
    <section className="relative isolate overflow-hidden bg-bg pt-14 lg:pt-24">
      <MovingBackground />
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.name} className="min-w-0">
              <MapCard {...item} linkLabel={linkLabel} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

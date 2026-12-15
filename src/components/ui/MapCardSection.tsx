// src/components/ui/MapCardSection.tsx
import { Container } from "@/components/ui/Container";
import { MapCard } from "@/components/ui/MapCard";
import { MovingBackground } from "@/components/ui/MovingBackground";
import type { Church } from "@/types/church";
import type { MapSettings } from "@/types/map";

interface MapCardSectionProps {
  linkLabel: string;
  items: Church[];
  mapSettings: MapSettings;
}

export function MapCardSection({ linkLabel, items, mapSettings }: MapCardSectionProps) {
  return (
    // No bottom padding: the footer already adds the same space
    <section className="relative isolate overflow-hidden bg-bg pt-14 lg:pt-24">
      <MovingBackground />
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li key={`${index}-${item.name}`} className="min-w-0">
              <MapCard {...item} linkLabel={linkLabel} mapSettings={mapSettings} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// src/components/ui/MapCardSectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { MapCardSkeleton } from "@/components/ui/MapCardSkeleton";

export function MapCardSectionSkeleton() {
  return (
    <div role="status" aria-label="Loading church directions" className="pt-14 lg:pt-24">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((key) => (
            <MapCardSkeleton key={key} />
          ))}
        </div>
      </Container>
    </div>
  );
}

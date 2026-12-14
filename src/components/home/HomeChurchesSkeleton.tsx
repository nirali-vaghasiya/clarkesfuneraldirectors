// src/components/home/HomeChurchesSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function HomeChurchesSkeleton() {
  return (
    <div role="status" aria-label="Loading church directions" className="pt-14 lg:pt-24">
      <Container>
        <Skeleton className="mx-auto h-24 w-72" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((key) => (
            <Skeleton key={key} className="h-20 rounded-2xl" />
          ))}
        </div>
      </Container>
    </div>
  );
}

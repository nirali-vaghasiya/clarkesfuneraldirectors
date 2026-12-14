// src/components/ui/PhotoStorySectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function PhotoStorySectionSkeleton() {
  return (
    <div role="status" aria-label="Loading funeral home section" className="py-14 lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Skeleton className="h-16 w-2/3" />
          <Skeleton className="h-64 w-full" />
        </div>
        <div className="mt-12 flex flex-col gap-3 lg:mt-16 lg:h-72 lg:flex-row">
          <Skeleton className="aspect-video rounded-3xl sm:aspect-[12/5] lg:aspect-auto lg:flex-1" />
          <Skeleton className="aspect-video sm:aspect-[12/5] rounded-3xl lg:aspect-auto lg:flex-1" />
        </div>
      </Container>
    </div>
  );
}

// src/components/about/AboutIntroSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function AboutIntroSkeleton() {
  return (
    <div role="status" aria-label="Loading introduction" className="py-14 lg:py-24">
      <Container>
        <div className="mx-auto max-w-6xl">
        <Skeleton className="mx-auto h-16 w-56 max-w-full" />
        <Skeleton className="mt-8 h-32 w-full lg:h-20" />
        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[2fr_1fr]">
          <Skeleton className="aspect-video rounded-3xl sm:aspect-[610/255]" />
          <Skeleton className="h-52 rounded-3xl lg:h-auto" />
        </div>
        </div>
      </Container>
    </div>
  );
}

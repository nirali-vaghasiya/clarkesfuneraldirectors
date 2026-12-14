// src/components/home/HomeHeroSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function HomeHeroSkeleton() {
  return (
    <div role="status" aria-label="Loading welcome section" className="relative lg:flex lg:h-[calc(100svh-9.5rem)] lg:min-h-[36rem] lg:items-center">
      <Skeleton className="h-72 rounded-none sm:h-[28rem] lg:absolute lg:inset-0 lg:h-auto" />
      <Container className="relative pt-4 pb-12 lg:py-0">
        <Skeleton className="h-64 max-w-xl rounded-3xl lg:h-80" />
      </Container>
    </div>
  );
}

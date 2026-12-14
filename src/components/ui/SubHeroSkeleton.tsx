// src/components/ui/SubHeroSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function SubHeroSkeleton() {
  return (
    <div role="status" aria-label="Loading page heading" className="flex min-h-80 items-end md:h-80 md:items-center lg:h-96">
      <Container className="pt-28 pb-8 md:py-0">
        <Skeleton className="h-40 rounded-3xl md:max-w-md lg:max-w-lg" />
      </Container>
    </div>
  );
}

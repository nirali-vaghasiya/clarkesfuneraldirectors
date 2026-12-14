// src/components/ui/SubHeroSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function SubHeroSkeleton() {
  return (
    <div role="status" aria-label="Loading page heading" className="flex min-h-72 items-center justify-center md:h-80 lg:h-96">
      <Container className="py-14">
        <Skeleton className="mx-auto h-32 max-w-lg rounded-3xl" />
      </Container>
    </div>
  );
}

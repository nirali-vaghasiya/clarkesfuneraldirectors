// src/components/ui/MediaTextSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function MediaTextSkeleton() {
  return (
    <div role="status" aria-label="Loading section" className="py-14 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Skeleton className="mx-auto aspect-4/3 w-full max-w-2xl rounded-3xl sm:aspect-[12/5]" />
        <Skeleton className="h-44 w-full" />
      </Container>
    </div>
  );
}

// src/components/about/AboutHistorySkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function AboutHistorySkeleton() {
  return (
    <div role="status" aria-label="Loading history" className="py-14 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="space-y-6">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
        <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-5">
          <Skeleton className="aspect-[3/4] rounded-2xl" />
          <Skeleton className="aspect-[3/4] rounded-2xl" />
          <Skeleton className="col-span-2 aspect-[7/5] rounded-2xl" />
        </div>
      </Container>
    </div>
  );
}

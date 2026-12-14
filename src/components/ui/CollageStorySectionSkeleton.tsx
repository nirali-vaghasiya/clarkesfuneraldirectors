// src/components/ui/CollageStorySectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function CollageStorySectionSkeleton() {
  return (
    <div role="status" aria-label="Loading story section" className="py-14 lg:py-24">
      <Container>
        <Skeleton className="mx-auto h-16 w-2/3 max-w-sm" />
        <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="mx-auto grid w-full max-w-xl grid-cols-2 gap-3 sm:gap-5">
            <Skeleton className="aspect-[3/4] rounded-2xl" />
            <Skeleton className="aspect-[3/4] rounded-2xl" />
            <Skeleton className="col-span-2 aspect-[7/5] rounded-2xl" />
          </div>
          <div className="space-y-10">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="h-40" />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

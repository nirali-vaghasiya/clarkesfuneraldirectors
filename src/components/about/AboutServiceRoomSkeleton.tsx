// src/components/about/AboutServiceRoomSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function AboutServiceRoomSkeleton() {
  return (
    <div role="status" aria-label="Loading service room section" className="pt-14 lg:pt-24 pb-10">
      <Container>
        <Skeleton className="mx-auto h-16 w-64 max-w-full" />
        <div className="mx-auto mt-12 grid max-w-2xl gap-10 lg:mt-16 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-72 rounded-3xl lg:h-96" />
          ))}
        </div>
      </Container>
    </div>
  );
}

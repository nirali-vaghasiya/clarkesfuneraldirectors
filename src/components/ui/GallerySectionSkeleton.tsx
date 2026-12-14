// src/components/ui/GallerySectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function GallerySectionSkeleton() {
  return (
    <div role="status" aria-label="Loading photos" className="bg-bg-alt py-14 lg:py-24">
      <Container>
        <div className="flex flex-wrap justify-center gap-5 lg:gap-7">
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} className="aspect-4/3 w-full max-w-md rounded-3xl sm:w-[calc(50%-0.625rem)] sm:max-w-none lg:w-[calc(33.333%-1.2rem)] xl:w-[calc(25%-1.35rem)]" />
          ))}
        </div>
        <Skeleton className="mx-auto mt-12 h-20 max-w-2xl lg:mt-16" />
      </Container>
    </div>
  );
}

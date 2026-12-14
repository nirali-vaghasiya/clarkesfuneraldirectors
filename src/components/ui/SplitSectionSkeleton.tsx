// src/components/ui/SplitSectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function SplitSectionSkeleton() {
  return (
    <div role="status" aria-label="Loading section" className="py-14 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Skeleton className="h-48 lg:h-64" />
          <div className="space-y-5 lg:space-y-6">
            <Skeleton className="h-72 rounded-3xl" />
            <Skeleton className="h-72 rounded-3xl" />
          </div>
        </div>
      </Container>
    </div>
  );
}

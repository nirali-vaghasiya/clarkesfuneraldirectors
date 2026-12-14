// src/components/ui/StatementSectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function StatementSectionSkeleton() {
  return (
    <div role="status" aria-label="Loading section" className="py-14 lg:py-24">
      <Container>
        <Skeleton className="mx-auto mb-8 h-16 w-2/3 max-w-sm" />
        <Skeleton className="mx-auto h-56 max-w-4xl rounded-3xl" />
      </Container>
    </div>
  );
}

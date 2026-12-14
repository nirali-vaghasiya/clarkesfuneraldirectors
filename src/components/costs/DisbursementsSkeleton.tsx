// src/components/costs/DisbursementsSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function DisbursementsSkeleton() {
  return (
    <div role="status" aria-label="Loading disbursements" className="py-14 lg:py-24">
      <Container>
        <Skeleton className="mx-auto h-40 max-w-3xl" />
        <Skeleton className="mt-10 h-96 rounded-3xl lg:mt-14 lg:h-72" />
        <Skeleton className="mt-10 h-40 rounded-3xl lg:mt-14 lg:h-32" />
      </Container>
    </div>
  );
}

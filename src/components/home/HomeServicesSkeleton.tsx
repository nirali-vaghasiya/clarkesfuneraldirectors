// src/components/home/HomeServicesSkeleton.tsx
import { ServiceCardSkeleton } from "@/components/home/ServiceCardSkeleton";
import { Container } from "@/components/ui/Container";

export function HomeServicesSkeleton() {
  return (
    <div role="status" aria-label="Loading services" className="bg-bg-alt py-14 lg:py-24">
      <Container className="grid max-w-md gap-8 lg:max-w-[90rem] lg:grid-cols-3">
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
      </Container>
    </div>
  );
}

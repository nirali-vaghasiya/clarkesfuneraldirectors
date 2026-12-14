// src/components/ui/ContactSectionSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function ContactSectionSkeleton() {
  return (
    <section role="status" aria-label="Loading contact details" className="pt-14 lg:pt-24">
      <Container>
        <Skeleton className="mx-auto h-10 w-full max-w-md lg:h-16" />
        <Skeleton className="mx-auto mt-5 h-5 w-full max-w-xs" />
        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-[1fr_1.6fr]">
          <Skeleton className="h-96 rounded-3xl lg:h-[34rem]" />
          <Skeleton className="h-80 rounded-3xl sm:h-96 lg:h-[34rem]" />
        </div>
      </Container>
    </section>
  );
}

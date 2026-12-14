// src/components/news/PostArticleSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export function PostArticleSkeleton() {
  return (
    <div role="status" aria-label="Loading notice" className="py-14 lg:py-24">
      <Container>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border">
          <Skeleton className="aspect-video rounded-none" />
          <div className="flex flex-col gap-6 p-4 min-[375px]:p-6 lg:p-10">
            <Skeleton className="h-14 rounded-full" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </Container>
    </div>
  );
}

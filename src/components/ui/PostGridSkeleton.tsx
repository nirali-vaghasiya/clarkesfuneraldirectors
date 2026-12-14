// src/components/ui/PostGridSkeleton.tsx
import { Container } from "@/components/ui/Container";
import { PostCardSkeleton } from "@/components/ui/PostCardSkeleton";

export function PostGridSkeleton() {
  return (
    <div role="status" aria-label="Loading notices" className="bg-bg-alt py-14 lg:py-24">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </Container>
    </div>
  );
}

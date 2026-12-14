// src/components/ui/PostGrid.tsx
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { PostCard } from "@/components/ui/PostCard";
import type { Post } from "@/types/news";

export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <section className="bg-bg-alt py-14 lg:py-24">
      <Container>
        {posts.length === 0 ? (
          <EmptyState message="There are no notices at the moment." />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {posts.map((post) => (
              <li key={post.slug} className="min-w-0">
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

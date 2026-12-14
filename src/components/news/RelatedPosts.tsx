// src/components/news/RelatedPosts.tsx
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PostMedia } from "@/components/ui/PostMedia";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PostSummary } from "@/types/news";

export function RelatedPosts({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="bg-bg-alt py-14 lg:py-24">
      <Container>
        <SectionHeading title="You might also like" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <li key={post.slug} className="min-w-0">
              <Link href={`/${post.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg text-center shadow-sm transition hover:border-accent-soft hover:shadow-xl">
                <PostMedia title={post.title} image={post.image} isAudio={post.isAudio} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <span className="flex grow items-center justify-center px-4 py-5 font-serif text-xl leading-snug font-semibold break-words text-ink-dark">{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

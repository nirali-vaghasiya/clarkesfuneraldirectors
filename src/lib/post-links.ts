// src/lib/post-links.ts
import type { PostSummary } from "@/types/news";

// The index is newest first, so the older post comes after the current one
export function getAdjacentPosts(index: PostSummary[], slug: string) {
  const position = index.findIndex((post) => post.slug === slug);
  if (position === -1) return { older: undefined, newer: undefined };
  return { older: index[position + 1], newer: index[position - 1] };
}

// "You might also like" on the live site lists posts that share a tag
export function getRelatedPosts(index: PostSummary[], slug: string, tags: number[]) {
  return index.filter((post) => post.slug !== slug && post.tags.some((tag) => tags.includes(tag))).slice(0, 4);
}

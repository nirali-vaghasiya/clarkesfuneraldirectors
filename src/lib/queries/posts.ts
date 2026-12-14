// src/lib/queries/posts.ts
import { toPost, toPostSummary } from "@/lib/map-post";
import { wpFetch } from "@/lib/wp-rest-client";
import type { Post, PostSummary } from "@/types/news";
import type { WpPost } from "@/types/wp";

const FULL_FIELDS = {
  _embed: "author,wp:featuredmedia,wp:term",
  _fields: "id,slug,date,link,title,content,excerpt,tags,format,_links,_embedded",
};

export async function getPostsByCategory(categorySlug: string): Promise<Post[]> {
  const [category] = await wpFetch<{ id: number }[]>("categories", { slug: categorySlug, _fields: "id" });
  if (!category) return [];
  const posts = await wpFetch<WpPost[]>("posts", { ...FULL_FIELDS, categories: String(category.id), per_page: "100" });
  return posts.map(toPost);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const [post] = await wpFetch<WpPost[]>("posts", { ...FULL_FIELDS, slug });
  return post ? toPost(post) : null;
}

// Newest first. Used for previous/next links and related posts (WordPress allows 100 at most)
export async function getPostIndex(): Promise<PostSummary[]> {
  const posts = await wpFetch<WpPost[]>("posts", {
    _embed: "wp:featuredmedia",
    _fields: "id,slug,date,title,tags,format,_links,_embedded",
    per_page: "100",
  });
  return posts.map(toPostSummary);
}

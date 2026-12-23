// src/lib/queries/posts.ts
// One request per page: the clarkes-headless plugin answers /post/{slug} in full.
import { cache } from "react";
import { BLOG_TAG, postTag } from "@/lib/cacheTags";
import { toPost, toPostSummary } from "@/lib/map-post";
import { parseNewsPage } from "@/lib/queries/news-page";
import { isSlug } from "@/lib/slug";
import { wpGet } from "@/lib/wp-client";
import type { NewsPageContent, Post, PostSummary } from "@/types/news";
import type { WpPage, WpPost } from "@/types/wp";

type PostAnswer = { post: WpPost; index: WpPost[]; page: WpPage | null };

export type PostView = { post: Post; index: PostSummary[]; news: NewsPageContent };

// A post, the post list (previous/next, related) and the news banner. Null when there is no such post.
// Bots ask for many made-up addresses: only a real slug shape reaches WordPress.
export const getPostView = cache(async (slug: string): Promise<PostView | null> => {
  if (!isSlug(slug)) return null;
  const answer = await wpGet<PostAnswer>(`post/${encodeURIComponent(slug)}`, {}, [BLOG_TAG, postTag(slug)]);
  if (!answer) return null;
  return { post: toPost(answer.post), index: answer.index.map(toPostSummary), news: parseNewsPage(answer.page) };
});

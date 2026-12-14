// src/lib/queries/posts.ts
// One request per page: the clarkes-headless plugin answers /news and /post/{slug} in full.
import { BLOG_TAG, NEWS_TAG, postTag } from "@/lib/cacheTags";
import { toPost, toPostSummary } from "@/lib/map-post";
import { parseNewsPage } from "@/lib/queries/news-page";
import { wpGet } from "@/lib/wp-client";
import { wpFetch } from "@/lib/wp-rest-client";
import type { NewsPageContent, Post, PostSummary } from "@/types/news";
import type { WpPage, WpPost } from "@/types/wp";

type NewsAnswer = { page: WpPage | null; posts: WpPost[]; total_pages: number };
type PostAnswer = { post: WpPost; index: WpPost[]; page: WpPage | null };

export type NewsListing = { page: NewsPageContent; posts: Post[]; totalPages: number };
export type PostView = { post: Post; index: PostSummary[]; news: NewsPageContent };

// Banner and posts for one page of /news
export async function getNewsListing(pageNumber: number): Promise<NewsListing> {
  const answer = await wpGet<NewsAnswer>("news", { page: pageNumber }, [BLOG_TAG, NEWS_TAG]);
  if (!answer) throw new Error("News API not found. Is the clarkes-headless plugin up to date?");
  return { page: parseNewsPage(answer.page), posts: answer.posts.map(toPost), totalPages: answer.total_pages };
}

// A post, the post list (previous/next, related) and the news banner. Null when there is no such post.
export async function getPostView(slug: string): Promise<PostView | null> {
  const answer = await wpGet<PostAnswer>(`post/${encodeURIComponent(slug)}`, {}, [BLOG_TAG, postTag(slug)]);
  if (!answer) return null;
  return { post: toPost(answer.post), index: answer.index.map(toPostSummary), news: parseNewsPage(answer.page) };
}

// Only for the build: which post pages to make ahead of time
export async function getPostSlugs(): Promise<string[]> {
  const posts = await wpFetch<{ slug: string }[]>("posts", { _fields: "slug", per_page: "100" }, [BLOG_TAG]);
  return posts.map(({ slug }) => slug);
}

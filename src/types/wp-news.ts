// src/types/wp-news.ts
// Raw WPGraphQL answer for /news: the banner and the News posts in one query
import type { WpBlogData } from "@/types/wp-blog";
import type { WpImageField } from "@/types/wp-site";

export interface WpNewsPost {
  databaseId: number;
  slug: string;
  date: string;
  link: string;
  title: string | null;
  excerpt: string | null;
  content: string | null;
  author: { node: { name: string | null } } | null;
  categories: { nodes: { name: string }[] } | null;
  tags: { nodes: { databaseId: number; name: string }[] } | null;
  postFormats: { nodes: { slug: string }[] } | null;
  featuredImage: WpImageField | null;
}

export interface WpNewsData extends WpBlogData {
  posts: { nodes: WpNewsPost[] } | null;
}

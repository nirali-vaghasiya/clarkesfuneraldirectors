// src/lib/queries/blog.ts
import { cache } from "react";
import { BLOG_PAGE_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { safeLoad } from "@/lib/safe-load";
import { toPageHero, toSeoTitle } from "@/lib/map-page";
import { PAGE_HERO } from "@/lib/queries/fragments";
import type { BlogContent } from "@/types/blog";
import type { WpBlogData } from "@/types/wp-blog";

const BLOG_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/blog/") { ... on Page { title ${PAGE_HERO} } }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=blog
export const getBlogContent = cache(async (): Promise<BlogContent> => {
  const data = await safeLoad(() => wpQuery<WpBlogData>(BLOG_QUERY, [BLOG_PAGE_TAG]), null);
  return {
    seoTitle: toSeoTitle(data?.nodeByUri?.title, data?.generalSettings.title),
    hero: toPageHero(data?.nodeByUri?.pageCommonHeadless),
  };
});

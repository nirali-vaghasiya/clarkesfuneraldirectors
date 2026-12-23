// src/lib/queries/news.ts
import { cache } from "react";
import { BLOG_TAG, NEWS_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { safeLoad } from "@/lib/safe-load";
import { mapNewsContent } from "@/lib/map-news";
import { IMAGE, PAGE_HERO } from "@/lib/queries/fragments";
import type { WpNewsData } from "@/types/wp-news";

const PER_PAGE = 12;

// WPGraphQL gives at most 100 posts in one request, so older notices than that are not listed
const NEWS_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/news/") { ... on Page { title ${PAGE_HERO} } }
  posts(first: 100, where: { categoryName: "news", status: PUBLISH }) {
    nodes {
      databaseId slug date link title excerpt content
      author { node { name } }
      categories { nodes { name } }
      tags { nodes { databaseId name } }
      postFormats { nodes { slug } }
      featuredImage { ${IMAGE} }
    }
  }
}`;

// One call for the banner and every page of the list, kept one week (?tag=news)
const getNews = cache(async () => mapNewsContent(await wpQuery<WpNewsData>(NEWS_QUERY, [BLOG_TAG, NEWS_TAG])));

export type NewsListingData = Awaited<ReturnType<typeof getNewsListing>>;

export async function getNewsListing(pageNumber: number) {
  const news = await safeLoad(getNews, null);
  // No list at all on failure: "no notices" would not be true
  if (!news) return { seoTitle: "", hero: undefined, posts: undefined, totalPages: 0 };

  const { seoTitle, hero, posts } = news;
  const start = (pageNumber - 1) * PER_PAGE;
  return { seoTitle, hero, posts: posts.slice(start, start + PER_PAGE), totalPages: Math.ceil(posts.length / PER_PAGE) };
}

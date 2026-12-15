// src/lib/map-news.ts
// Turns the WPGraphQL answer into the /news banner and post cards
import { toPageHero, toSeoTitle } from "@/lib/map-page";
import { parsePostContent } from "@/lib/wp-content";
import { toImage } from "@/lib/wp-fields";
import { decodeEntities, htmlToText } from "@/lib/wp-text";
import type { Post } from "@/types/news";
import type { WpNewsData, WpNewsPost } from "@/types/wp-news";

function toNewsPost(post: WpNewsPost): Post {
  const title = decodeEntities(post.title ?? "");
  const tags = post.tags?.nodes ?? [];

  return {
    ...parsePostContent(post.content ?? ""),
    slug: post.slug,
    title,
    date: post.date,
    link: post.link,
    tags: tags.map((tag) => tag.databaseId),
    tagNames: tags.map((tag) => decodeEntities(tag.name)),
    categories: (post.categories?.nodes ?? []).map((category) => decodeEntities(category.name)),
    author: post.author?.node.name ?? "",
    excerpt: htmlToText(post.excerpt ?? "").replace("[…]", "…"),
    isAudio: Boolean(post.postFormats?.nodes.some((format) => format.slug === "post-format-audio")),
    image: toImage(post.featuredImage),
  };
}

export function mapNewsContent(data: WpNewsData) {
  return {
    seoTitle: toSeoTitle(data.nodeByUri?.title, data.generalSettings.title),
    hero: toPageHero(data.nodeByUri?.pageCommonHeadless),
    posts: (data.posts?.nodes ?? []).map(toNewsPost),
  };
}

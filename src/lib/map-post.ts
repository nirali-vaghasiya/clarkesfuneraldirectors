// src/lib/map-post.ts
import { parsePostContent } from "@/lib/wp-content";
import { decodeEntities, htmlToText } from "@/lib/wp-text";
import type { ContentImage } from "@/types/home";
import type { Post, PostSummary } from "@/types/news";
import type { WpPost } from "@/types/wp";

function toImage(post: WpPost): ContentImage | undefined {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return undefined;
  return {
    src: media.source_url,
    alt: media.alt_text ?? "",
    width: media.media_details?.width ?? 1200,
    height: media.media_details?.height ?? 800,
  };
}

export function toPostSummary(post: WpPost): PostSummary {
  return {
    slug: post.slug,
    title: decodeEntities(post.title.rendered),
    date: post.date,
    tags: post.tags,
    isAudio: post.format === "audio",
    image: toImage(post),
  };
}

export function toPost(post: WpPost): Post {
  const terms = post._embedded?.["wp:term"]?.flat() ?? [];
  const names = (taxonomy: string) => terms.filter((term) => term.taxonomy === taxonomy).map((term) => decodeEntities(term.name));

  return {
    ...toPostSummary(post),
    ...parsePostContent(post.content?.rendered ?? ""),
    link: post.link,
    author: post._embedded?.author?.[0]?.name ?? "",
    categories: names("category"),
    tagNames: names("post_tag"),
    excerpt: htmlToText(post.excerpt?.rendered ?? "").replace("[…]", "…"),
  };
}

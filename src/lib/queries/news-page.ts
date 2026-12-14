// src/lib/queries/news-page.ts
import { wpFetch } from "@/lib/wp-rest-client";
import { decodeEntities, htmlToText } from "@/lib/wp-text";
import type { NewsPageContent } from "@/types/news";
import type { WpPage } from "@/types/wp";

// Temporary: the live site has no SEO data in the REST API
export const SEO_SUFFIX = " – Clarkes Funeral Home | Bailieborough";

// The banner heading, line and photo are read from the "News" page built in WordPress
export async function getNewsPage(): Promise<NewsPageContent> {
  const [page] = await wpFetch<WpPage[]>("pages", { slug: "news", _fields: "title,content" });
  if (!page) throw new Error("WordPress page 'news' was not found");

  const html = page.content.rendered;
  const heading = html.match(/<h3[^>]*av-special-heading-tag[^>]*>([\s\S]*?)<\/h3>/i)?.[1];
  const line = html.match(/<div[^>]*av-subheading[^>]*>([\s\S]*?)<\/div>/i)?.[1];
  const photo = html.match(/background-image:\s*url\(([^)]+)\)/i)?.[1];
  const pageTitle = decodeEntities(page.title.rendered);

  return {
    seoTitle: `${pageTitle}${SEO_SUFFIX}`,
    hero: {
      title: heading ? htmlToText(heading) : pageTitle,
      text: line ? htmlToText(line) : undefined,
      // The size is not used because the banner photo fills its box
      image: { src: photo?.replace(/["']/g, "") ?? "", alt: "", width: 1732, height: 1155 },
    },
  };
}

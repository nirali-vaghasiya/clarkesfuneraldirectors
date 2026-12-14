// src/lib/map-page.ts
// Mapping shared by the inner pages: banner, editor text and the browser title
import { toImage, toText } from "@/lib/wp-fields";
import { htmlToText } from "@/lib/wp-text";
import type { ContentImage } from "@/types/home";
import type { WpHeroFields } from "@/types/wp-hero";

// Editor text becomes one string for each paragraph
export const toParagraphs = (html: string | null) =>
  (html ?? "").split(/<\/p>|(?:<br\s*\/?>\s*){2,}|\r?\n\s*\r?\n/i).map(htmlToText).filter(Boolean);

export function toPageHero(fields: WpHeroFields | null | undefined) {
  const title = toText(fields?.heroTitle);
  const image: ContentImage | undefined = toImage(fields?.heroBackgroundImage);
  if (!title && !image) return undefined;
  return { title, image, text: toText(fields?.heroDescription) };
}

export const toSeoTitle = (page: string | null | undefined, site: string | null | undefined) =>
  [page, site]
    .map((part) => toText(part).replace(/\s+/g, " "))
    .filter(Boolean)
    .join(" – ");

// src/lib/wp-fields.ts
// Shared helpers that turn ACF field answers into what the components use
import { decodeEntities } from "@/lib/wp-text";
import type { LinkItem, SiteImage } from "@/types/site";
import type { WpImageField, WpLinkField } from "@/types/wp-site";

export const toText = (value: string | null | undefined) => decodeEntities(value ?? "").trim();

// WordPress addresses become local paths; outside links stay as they are
export function toHref(url: string): string {
  const wpUrl = process.env.NEXT_PUBLIC_WP_URL ?? "";
  const path = wpUrl && url.startsWith(wpUrl) ? url.slice(wpUrl.length) || "/" : url;
  return path.startsWith("/") ? path.replace(/(.)\/$/, "$1") : path;
}

export function toImage(field: WpImageField | null | undefined, fallbackAlt = ""): SiteImage | undefined {
  const node = field?.node;
  const { width, height } = node?.mediaDetails ?? {};
  if (!node || !width || !height) return undefined;
  return { src: node.sourceUrl, width, height, alt: node.altText || fallbackAlt };
}

export function toLink(field: WpLinkField | null | undefined): LinkItem | undefined {
  if (!field?.url || !field.title) return undefined;
  return { label: toText(field.title), href: toHref(field.url) };
}

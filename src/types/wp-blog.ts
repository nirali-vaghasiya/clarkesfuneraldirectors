// src/types/wp-blog.ts
// Raw WPGraphQL answer for the Blog page banner
import type { WpHeroFields } from "@/types/wp-hero";

export interface WpBlogData {
  generalSettings: { title: string | null };
  nodeByUri: { title?: string | null; pageCommonHeadless?: WpHeroFields | null } | null;
}

// src/types/wp-hero.ts
// Raw WPGraphQL answer for the shared "Page Common Headless" banner fields
import type { WpImageField } from "@/types/wp-site";

export interface WpHeroFields {
  heroTitle: string | null;
  heroDescription: string | null;
  heroBackgroundImage: WpImageField | null;
}

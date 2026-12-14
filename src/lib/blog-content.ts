// src/lib/blog-content.ts
import type { BlogContent } from "@/types/blog";

// Temporary copy of the live Blog page title: replace with a WPGraphQL query once the plugin is active
const BLOG_CONTENT: BlogContent = {
  seoTitle: "Blog – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Blog",
    // The live page has no banner; same photo as the Our Services and Costs pages
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2015/05/wheat-background.jpg",
      width: 1732,
      height: 1155,
      alt: "",
    },
  },
};

export async function getBlogContent(): Promise<BlogContent> {
  return BLOG_CONTENT;
}

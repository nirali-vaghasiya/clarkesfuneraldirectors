// app/news/page.tsx
import type { Metadata } from "next";
import { PostGrid } from "@/components/ui/PostGrid";
import { SubHero } from "@/components/ui/SubHero";
import { getNewsPage } from "@/lib/queries/news-page";
import { getPostsByCategory } from "@/lib/queries/posts";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getNewsPage();
  return { title: seoTitle };
}

export default async function NewsPage() {
  const [page, posts] = await Promise.all([getNewsPage(), getPostsByCategory("news")]);

  return (
    <main>
      <SubHero {...page.hero} />
      <PostGrid posts={posts} />
    </main>
  );
}

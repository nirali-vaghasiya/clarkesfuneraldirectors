// app/(site)/news/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/ui/PostGrid";
import { SubHero } from "@/components/ui/SubHero";
import { getNewsListing } from "@/lib/queries/news";

type Props = { searchParams: Promise<{ page?: string }> };

async function currentPage({ searchParams }: Props) {
  const { page } = await searchParams;
  return Math.max(1, Math.floor(Number(page)) || 1);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { seoTitle } = await getNewsListing(await currentPage(props));
  return seoTitle ? { title: seoTitle } : {};
}

export default async function NewsPage(props: Props) {
  const current = await currentPage(props);
  const { hero, posts, totalPages } = await getNewsListing(current);
  if (current > 1 && posts?.length === 0) notFound();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {posts && <PostGrid posts={posts} current={current} totalPages={totalPages} basePath="/news" />}
    </main>
  );
}

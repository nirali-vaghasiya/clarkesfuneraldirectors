// app/(site)/news/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/ui/PostGrid";
import { SubHero } from "@/components/ui/SubHero";
import { getNewsListing } from "@/lib/queries/posts";

type Props = { searchParams: Promise<{ page?: string }> };

async function currentPage({ searchParams }: Props) {
  const { page } = await searchParams;
  return Math.max(1, Math.floor(Number(page)) || 1);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { page } = await getNewsListing(await currentPage(props));
  return { title: page.seoTitle };
}

export default async function NewsPage(props: Props) {
  const current = await currentPage(props);
  const { page, posts, totalPages } = await getNewsListing(current);
  if (current > 1 && posts.length === 0) notFound();

  return (
    <main>
      <SubHero {...page.hero} />
      <PostGrid posts={posts} current={current} totalPages={totalPages} basePath="/news" />
    </main>
  );
}

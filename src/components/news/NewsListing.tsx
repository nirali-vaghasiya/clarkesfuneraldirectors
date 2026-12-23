// src/components/news/NewsListing.tsx
import { PostGrid } from "@/components/ui/PostGrid";
import { SubHero } from "@/components/ui/SubHero";
import type { NewsListingData } from "@/lib/queries/news";

type Props = { listing: NewsListingData; current: number };

export function NewsListing({ listing: { hero, posts, totalPages }, current }: Props) {
  return (
    <main>
      {hero && <SubHero {...hero} />}
      {posts && <PostGrid posts={posts} current={current} totalPages={totalPages} basePath="/news" />}
    </main>
  );
}

// app/(site)/history/page.tsx
import type { Metadata } from "next";
import { CollageStorySection } from "@/components/ui/CollageStorySection";
import { StatementSection } from "@/components/ui/StatementSection";
import { SubHero } from "@/components/ui/SubHero";
import { getHistoryContent } from "@/lib/queries/history";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getHistoryContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function HistoryPage() {
  const { hero, story, closing } = await getHistoryContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {story && <CollageStorySection {...story} />}
      {closing && <StatementSection {...closing} />}
    </main>
  );
}

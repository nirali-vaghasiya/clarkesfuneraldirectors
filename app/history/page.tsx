// app/history/page.tsx
import type { Metadata } from "next";
import { CollageStorySection } from "@/components/ui/CollageStorySection";
import { StatementSection } from "@/components/ui/StatementSection";
import { SubHero } from "@/components/ui/SubHero";
import { getHistoryContent } from "@/lib/history-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getHistoryContent();
  return { title: seoTitle };
}

export default async function HistoryPage() {
  const { hero, storyTitle, paragraphs, images, closingTitle, closing } = await getHistoryContent();

  return (
    <main>
      <SubHero {...hero} />
      <CollageStorySection title={storyTitle} paragraphs={paragraphs} images={images} />
      <StatementSection title={closingTitle} text={closing} />
    </main>
  );
}

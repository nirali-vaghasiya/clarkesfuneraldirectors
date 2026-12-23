// app/(site)/history/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { CollageStorySection } from "@/components/ui/CollageStorySection";
import { StatementSection } from "@/components/ui/StatementSection";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getHistoryContent } from "@/lib/queries/history";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getHistoryContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function HistoryPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero, story, closing } = await getHistoryContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {story && <CollageStorySection {...story} />}
      {closing && <StatementSection {...closing} />}
    </main>
  );
}

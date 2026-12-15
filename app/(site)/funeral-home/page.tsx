// app/(site)/funeral-home/page.tsx
import type { Metadata } from "next";
import { MediaText } from "@/components/ui/MediaText";
import { SubHero } from "@/components/ui/SubHero";
import { getFuneralHomeContent } from "@/lib/queries/funeral-home";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getFuneralHomeContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function FuneralHomePage() {
  const { hero, blocks } = await getFuneralHomeContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {blocks.map((block, index) => (
        <MediaText key={index} {...block} reverse={index % 2 === 1} tone={index % 2 === 1 ? "tint" : "plain"} />
      ))}
    </main>
  );
}

// app/funeral-home/page.tsx
import type { Metadata } from "next";
import { MediaText } from "@/components/ui/MediaText";
import { SubHero } from "@/components/ui/SubHero";
import { getFuneralHomeContent } from "@/lib/funeral-home-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getFuneralHomeContent();
  return { title: seoTitle };
}

export default async function FuneralHomePage() {
  const { hero, blocks } = await getFuneralHomeContent();

  return (
    <main>
      <SubHero {...hero} />
      {blocks.map((block, index) => (
        <MediaText key={block.title} title={block.title} image={block.image} paragraphs={[block.text]} reverse={index % 2 === 1} tone={index % 2 === 1 ? "tint" : "plain"} />
      ))}
    </main>
  );
}

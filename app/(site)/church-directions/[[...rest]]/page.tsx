// app/(site)/church-directions/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { MapCardSection } from "@/components/ui/MapCardSection";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getChurchContent } from "@/lib/queries/church-directions";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getChurchContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function ChurchDirectionsPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero, linkLabel, items, mapSettings } = await getChurchContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {items.length > 0 && <MapCardSection linkLabel={linkLabel} items={items} mapSettings={mapSettings} />}
    </main>
  );
}

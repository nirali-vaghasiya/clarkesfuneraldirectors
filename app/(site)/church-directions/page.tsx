// app/(site)/church-directions/page.tsx
import type { Metadata } from "next";
import { MapCardSection } from "@/components/ui/MapCardSection";
import { SubHero } from "@/components/ui/SubHero";
import { getChurchContent } from "@/lib/queries/church-directions";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getChurchContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function ChurchDirectionsPage() {
  const { hero, linkLabel, items, mapSettings } = await getChurchContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {items.length > 0 && <MapCardSection linkLabel={linkLabel} items={items} mapSettings={mapSettings} />}
    </main>
  );
}

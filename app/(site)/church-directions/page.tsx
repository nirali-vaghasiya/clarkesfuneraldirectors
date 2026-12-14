// app/church-directions/page.tsx
import type { Metadata } from "next";
import { MapCardSection } from "@/components/ui/MapCardSection";
import { SubHero } from "@/components/ui/SubHero";
import { getChurchContent } from "@/lib/church-content";
import { getMapSettings } from "@/lib/queries/map";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getChurchContent();
  return { title: seoTitle };
}

export default async function ChurchDirectionsPage() {
  const [{ hero, linkLabel, items }, mapSettings] = await Promise.all([getChurchContent(), getMapSettings()]);

  return (
    <main>
      <SubHero {...hero} />
      <MapCardSection linkLabel={linkLabel} items={items} mapSettings={mapSettings} />
    </main>
  );
}

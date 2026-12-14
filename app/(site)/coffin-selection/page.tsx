// app/(site)/coffin-selection/page.tsx
import type { Metadata } from "next";
import { GallerySection } from "@/components/ui/GallerySection";
import { SubHero } from "@/components/ui/SubHero";
import { getCoffinContent } from "@/lib/queries/coffins";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getCoffinContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function CoffinSelectionPage() {
  const { hero, items, note } = await getCoffinContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {(items.length > 0 || note) && <GallerySection items={items} note={note} />}
    </main>
  );
}

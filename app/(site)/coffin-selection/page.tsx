// app/coffin-selection/page.tsx
import type { Metadata } from "next";
import { GallerySection } from "@/components/ui/GallerySection";
import { SubHero } from "@/components/ui/SubHero";
import { getCoffinContent } from "@/lib/coffin-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getCoffinContent();
  return { title: seoTitle };
}

export default async function CoffinSelectionPage() {
  const coffins = await getCoffinContent();

  return (
    <main>
      <SubHero {...coffins.hero} />
      <GallerySection items={coffins.items} note={coffins.note} />
    </main>
  );
}

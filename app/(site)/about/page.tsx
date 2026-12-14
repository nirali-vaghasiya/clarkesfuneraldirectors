// app/(site)/about/page.tsx
import type { Metadata } from "next";
import { AboutHistory } from "@/components/about/AboutHistory";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutServiceRoom } from "@/components/about/AboutServiceRoom";
import { PhotoStorySection } from "@/components/ui/PhotoStorySection";
import { SubHero } from "@/components/ui/SubHero";
import { getAboutContent } from "@/lib/queries/about";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getAboutContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function AboutPage() {
  const { hero, intro, history, funeralHome, serviceRoom } = await getAboutContent();

  return (
    <main>
      {hero && <SubHero {...hero} imagePosition="object-[center_72%]" />}
      {intro && <AboutIntro intro={intro} />}
      {history && <AboutHistory history={history} />}
      {funeralHome && <PhotoStorySection {...funeralHome} />}
      {serviceRoom && <AboutServiceRoom serviceRoom={serviceRoom} />}
    </main>
  );
}

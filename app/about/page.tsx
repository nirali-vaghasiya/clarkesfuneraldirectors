// app/about/page.tsx
import type { Metadata } from "next";
import { AboutHistory } from "@/components/about/AboutHistory";
import { AboutIntro } from "@/components/about/AboutIntro";
import { AboutServiceRoom } from "@/components/about/AboutServiceRoom";
import { SubHero } from "@/components/ui/SubHero";
import { PhotoStorySection } from "@/components/ui/PhotoStorySection";
import { getAboutContent } from "@/lib/about-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getAboutContent();
  return { title: seoTitle };
}

export default async function AboutPage() {
  const about = await getAboutContent();

  return (
    <main>
      <SubHero {...about.hero} imagePosition="object-[center_72%]" />
      <AboutIntro intro={about.intro} accreditation={about.accreditation} />
      <AboutHistory history={about.history} />
      <PhotoStorySection {...about.funeralHome} />
      <AboutServiceRoom serviceRoom={about.serviceRoom} />
    </main>
  );
}

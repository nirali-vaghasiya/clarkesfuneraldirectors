// app/(site)/page.tsx
import type { Metadata } from "next";
import { HomeHeritage } from "@/components/home/HomeHeritage";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeRibbon } from "@/components/home/HomeRibbon";
import { HomeServices } from "@/components/home/HomeServices";
import { getHomeContent } from "@/lib/queries/home";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getHomeContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function Home() {
  const { hero, ribbon, heritage, services } = await getHomeContent();

  return (
    <main>
      {hero && <HomeHero hero={hero} />}
      {ribbon.length > 0 && <HomeRibbon items={ribbon} />}
      {heritage && <HomeHeritage heritage={heritage} />}
      {services && <HomeServices services={services} />}
    </main>
  );
}

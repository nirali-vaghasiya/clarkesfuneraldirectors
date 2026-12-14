// app/page.tsx
import type { Metadata } from "next";
import { HomeChurches } from "@/components/home/HomeChurches";
import { HomeFuneralHome } from "@/components/home/HomeFuneralHome";
import { HomeHeritage } from "@/components/home/HomeHeritage";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeRibbon } from "@/components/home/HomeRibbon";
import { HomeServices } from "@/components/home/HomeServices";
import { getHomeContent } from "@/lib/home-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getHomeContent();
  return { title: seoTitle };
}

export default async function Home() {
  const home = await getHomeContent();

  return (
    <main>
      <HomeHero hero={home.hero} />
      <HomeRibbon items={home.serviceList.items} />
      <HomeHeritage heritage={home.heritage} />
      <HomeServices heading={home.servicesHeading} services={home.services} />
      {/* <HomeFuneralHome funeralHome={home.funeralHome} /> */}
      {/* <HomeChurches churches={home.churches} /> */}
    </main>
  );
}

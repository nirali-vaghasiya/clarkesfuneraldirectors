// app/(site)/service-room/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { MediaText } from "@/components/ui/MediaText";
import { StatementSection } from "@/components/ui/StatementSection";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getServiceRoomContent } from "@/lib/queries/service-room";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getServiceRoomContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function ServiceRoomPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero, memory, services } = await getServiceRoomContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {memory && <StatementSection {...memory} />}
      {services && <MediaText {...services} />}
    </main>
  );
}

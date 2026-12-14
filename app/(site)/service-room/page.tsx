// app/service-room/page.tsx
import type { Metadata } from "next";
import { MediaText } from "@/components/ui/MediaText";
import { StatementSection } from "@/components/ui/StatementSection";
import { SubHero } from "@/components/ui/SubHero";
import { getServiceRoomContent } from "@/lib/service-room-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getServiceRoomContent();
  return { title: seoTitle };
}

export default async function ServiceRoomPage() {
  const { hero, statementTitle, statement, detailsTitle, paragraphs, image } = await getServiceRoomContent();

  return (
    <main>
      <SubHero {...hero} />
      <StatementSection title={statementTitle} text={statement} />
      <MediaText title={detailsTitle} image={image} paragraphs={paragraphs} />
    </main>
  );
}

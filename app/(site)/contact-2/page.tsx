// app/contact-2/page.tsx
import type { Metadata } from "next";
import { SubHero } from "@/components/ui/SubHero";
import { ContactSection } from "@/components/ui/ContactSection";
import { getContactContent } from "@/lib/queries/contact";
import { getMapSettings } from "@/lib/queries/map";
import { getSiteContent } from "@/lib/queries/site";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getContactContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function ContactPage() {
  const [contact, site, mapSettings] = await Promise.all([
    getContactContent(),
    getSiteContent(),
    getMapSettings(),
  ]);

  return (
    <main>
      {contact.hero && <SubHero {...contact.hero} imagePosition="object-[center_72%]" />}
      <ContactSection contact={contact} site={site} mapSettings={mapSettings} />
    </main>
  );
}

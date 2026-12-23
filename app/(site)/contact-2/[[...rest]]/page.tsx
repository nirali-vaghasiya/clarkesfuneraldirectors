// app/(site)/contact-2/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { SubHero } from "@/components/ui/SubHero";
import { ContactSection } from "@/components/ui/ContactSection";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getContactContent } from "@/lib/queries/contact";
import { getSiteContent } from "@/lib/queries/site";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getContactContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function ContactPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const [{ mapSettings, ...contact }, site] = await Promise.all([getContactContent(), getSiteContent()]);

  return (
    <main>
      {contact.hero && <SubHero {...contact.hero} imagePosition="object-[center_72%]" />}
      <ContactSection contact={contact} site={site} mapSettings={mapSettings} />
    </main>
  );
}

// app/contact-2/page.tsx
import type { Metadata } from "next";
import { ContactSection } from "@/components/ui/ContactSection";
import { getContactContent } from "@/lib/contact-content";
import { getSiteContent } from "@/lib/site-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getContactContent();
  return { title: seoTitle };
}

export default async function ContactPage() {
  const [contact, site] = await Promise.all([getContactContent(), getSiteContent()]);

  return (
    <main>
      <ContactSection contact={contact} site={site} />
    </main>
  );
}

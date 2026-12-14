// app/our-services/page.tsx
import type { Metadata } from "next";
import { PlannedFuneral } from "@/components/services/PlannedFuneral";
import { ServiceList } from "@/components/services/ServiceList";
import { SubHero } from "@/components/ui/SubHero";
import { getServicesContent } from "@/lib/services-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getServicesContent();
  return { title: seoTitle };
}

export default async function OurServicesPage() {
  const services = await getServicesContent();

  return (
    <main>
      <SubHero {...services.hero} />
      <ServiceList serviceList={services.serviceList} />
      <PlannedFuneral planned={services.planned} />
    </main>
  );
}

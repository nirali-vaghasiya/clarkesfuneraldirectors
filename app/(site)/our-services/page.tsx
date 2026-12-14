// app/(site)/our-services/page.tsx
import type { Metadata } from "next";
import { PlannedFuneral } from "@/components/services/PlannedFuneral";
import { ServiceList } from "@/components/services/ServiceList";
import { SubHero } from "@/components/ui/SubHero";
import { getServicesContent } from "@/lib/queries/services";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getServicesContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function OurServicesPage() {
  const { hero, serviceList, planned } = await getServicesContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {serviceList && <ServiceList serviceList={serviceList} />}
      {planned && <PlannedFuneral planned={planned} />}
    </main>
  );
}

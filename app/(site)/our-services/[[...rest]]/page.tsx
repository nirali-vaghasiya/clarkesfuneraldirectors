// app/(site)/our-services/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { PlannedFuneral } from "@/components/services/PlannedFuneral";
import { ServiceList } from "@/components/services/ServiceList";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getServicesContent } from "@/lib/queries/services";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getServicesContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function OurServicesPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero, serviceList, planned } = await getServicesContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {serviceList && <ServiceList serviceList={serviceList} />}
      {planned && <PlannedFuneral planned={planned} />}
    </main>
  );
}

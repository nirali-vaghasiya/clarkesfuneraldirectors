// app/(site)/costs/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { Benefits } from "@/components/costs/Benefits";
import { CreditUnion } from "@/components/costs/CreditUnion";
import { DirectorCharges } from "@/components/costs/DirectorCharges";
import { Disbursements } from "@/components/costs/Disbursements";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getCostsContent } from "@/lib/queries/costs";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getCostsContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function CostsPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero, charges, disbursements, benefits, creditUnion } = await getCostsContent();

  return (
    <main>
      {hero && <SubHero {...hero} />}
      {charges && <DirectorCharges charges={charges} />}
      {disbursements && <Disbursements disbursements={disbursements} />}
      {benefits && <Benefits benefits={benefits} />}
      {creditUnion && <CreditUnion creditUnion={creditUnion} />}
    </main>
  );
}

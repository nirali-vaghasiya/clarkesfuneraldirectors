// app/costs/page.tsx
import type { Metadata } from "next";
import { Benefits } from "@/components/costs/Benefits";
import { CreditUnion } from "@/components/costs/CreditUnion";
import { DirectorCharges } from "@/components/costs/DirectorCharges";
import { Disbursements } from "@/components/costs/Disbursements";
import { SubHero } from "@/components/ui/SubHero";
import { getCostsContent } from "@/lib/costs-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getCostsContent();
  return { title: seoTitle };
}

export default async function CostsPage() {
  const costs = await getCostsContent();

  return (
    <main>
      <SubHero {...costs.hero} />
      <DirectorCharges charges={costs.charges} />
      <Disbursements disbursements={costs.disbursements} />
      <Benefits benefits={costs.benefits} />
      <CreditUnion creditUnion={costs.creditUnion} />
    </main>
  );
}

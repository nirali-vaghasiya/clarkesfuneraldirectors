// src/lib/queries/costs.ts
import { cache } from "react";
import { COSTS_TAG } from "@/lib/cacheTags";
import { wpQuery } from "@/lib/graphql-client";
import { mapCostsContent } from "@/lib/map-costs";
import { LINK, PAGE_HERO } from "@/lib/queries/fragments";
import type { CostsContent } from "@/types/costs";
import type { WpCostsData } from "@/types/wp-costs";

const COSTS_QUERY = `{
  generalSettings { title }
  nodeByUri(uri: "/costs/") {
    ... on Page {
      title
      ${PAGE_HERO}
      costsPageHeadless {
        chargesTitle chargesSubtitle chargesPrice chargesList { chargeDescription } chargesNote
        disbursementsTitle disbursementsDescription disbursementsList { disbursementName } appointmentText appointmentPhone
        benefitsTitle benefitsDescription benefitsButton { ${LINK} }
        creditTitle creditSubtitle creditBenefitsTitle creditBenefitsDescription creditBenefitsList { creditBenefitName }
        creditFootnoteLink { ${LINK} } creditBenefitsNote creditApplyTitle creditApplyDescription creditApplyButton { ${LINK} }
      }
    }
  }
}`;

// One call, kept one week, cleared with /api/revalidate?tag=costs
export const getCostsContent = cache(async (): Promise<CostsContent> => {
  try {
    return mapCostsContent(await wpQuery<WpCostsData>(COSTS_QUERY, [COSTS_TAG]));
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return mapCostsContent(null);
  }
});

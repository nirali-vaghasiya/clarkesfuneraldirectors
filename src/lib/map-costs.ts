// src/lib/map-costs.ts
// Turns the WPGraphQL answer into Costs sections; a section without data is left out
import { toPageHero, toParagraphs, toSeoTitle } from "@/lib/map-page";
import { toLink, toText } from "@/lib/wp-fields";
import type { CostsContent } from "@/types/costs";
import type { WpCostsData, WpCostsFields } from "@/types/wp-costs";

const toList = <T>(rows: T[] | null, pick: (row: T) => string | null) => (rows ?? []).map((row) => toText(pick(row))).filter(Boolean);

// A section is kept when at least one of its parts has a value
const filled = <T extends object>(section: T): T | undefined =>
  Object.values(section).some((value) => (Array.isArray(value) ? value.length : typeof value === "object" && value && "text" in value ? value.text || value.phone : value)) ? section : undefined;

export function mapCostsContent(data: WpCostsData | null): CostsContent {
  const page = data?.nodeByUri;
  const fields: WpCostsFields | null | undefined = page?.costsPageHeadless;
  const shared = { seoTitle: toSeoTitle(page?.title, data?.generalSettings.title), hero: toPageHero(page?.pageCommonHeadless) };
  if (!fields) return shared;

  return {
    ...shared,
    charges: filled({
      title: toText(fields.chargesTitle),
      lead: toText(fields.chargesSubtitle),
      price: toText(fields.chargesPrice),
      items: toList(fields.chargesList, (row) => row.chargeDescription),
      wake: toText(fields.chargesNote),
    }),
    disbursements: filled({
      title: toText(fields.disbursementsTitle),
      text: toText(fields.disbursementsDescription),
      items: toList(fields.disbursementsList, (row) => row.disbursementName),
      appointment: { text: toText(fields.appointmentText), phone: toText(fields.appointmentPhone) },
    }),
    benefits: filled({
      title: toText(fields.benefitsTitle),
      paragraphs: toParagraphs(fields.benefitsDescription),
      link: toLink(fields.benefitsButton),
    }),
    creditUnion: filled({
      title: toText(fields.creditTitle),
      subtitle: toText(fields.creditSubtitle),
      benefitsTitle: toText(fields.creditBenefitsTitle),
      benefitsIntro: toText(fields.creditBenefitsDescription),
      benefits: toList(fields.creditBenefitsList, (row) => row.creditBenefitName),
      footnote: toLink(fields.creditFootnoteLink),
      benefitsNote: toText(fields.creditBenefitsNote),
      applyTitle: toText(fields.creditApplyTitle),
      applyText: toText(fields.creditApplyDescription),
      link: toLink(fields.creditApplyButton),
    }),
  };
}

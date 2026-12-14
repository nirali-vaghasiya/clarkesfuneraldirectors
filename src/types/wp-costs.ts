// src/types/wp-costs.ts
// Raw WPGraphQL answer for "Page Common Headless" (banner) and "Costs Page Headless"
import type { WpHeroFields } from "@/types/wp-hero";
import type { WpLinkField } from "@/types/wp-site";

type Text = string | null;

export interface WpCostsFields {
  chargesTitle: Text;
  chargesSubtitle: Text;
  chargesPrice: Text;
  chargesList: { chargeDescription: Text }[] | null;
  chargesNote: Text;
  disbursementsTitle: Text;
  disbursementsDescription: Text;
  disbursementsList: { disbursementName: Text }[] | null;
  appointmentText: Text;
  appointmentPhone: Text;
  benefitsTitle: Text;
  benefitsDescription: Text;
  benefitsButton: WpLinkField | null;
  creditTitle: Text;
  creditSubtitle: Text;
  creditBenefitsTitle: Text;
  creditBenefitsDescription: Text;
  creditBenefitsList: { creditBenefitName: Text }[] | null;
  creditFootnoteLink: WpLinkField | null;
  creditBenefitsNote: Text;
  creditApplyTitle: Text;
  creditApplyDescription: Text;
  creditApplyButton: WpLinkField | null;
}

export interface WpCostsData {
  generalSettings: { title: Text };
  nodeByUri: {
    title?: Text;
    pageCommonHeadless?: WpHeroFields | null;
    costsPageHeadless?: WpCostsFields | null;
  } | null;
}

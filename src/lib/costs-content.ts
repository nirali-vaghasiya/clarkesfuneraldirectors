// src/lib/costs-content.ts
import type { CostsContent } from "@/types/costs";

// Temporary word-for-word copy of the live Costs page: replace with a WPGraphQL query once the plugin is active
const COSTS_CONTENT: CostsContent = {
  seoTitle: "Costs – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Costs",
    text: "Funerals are a very personal function and no two are the same.",
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2015/05/wheat-background.jpg",
      width: 1732,
      height: 1155,
      alt: "",
    },
  },
  charges: {
    title: "FUNERAL DIRECTOR’S CHARGES",
    lead: "Funeral director’s charges include:",
    items: [
      "The coffin, as selected by the family.",
      "Removal of remains from place of death to our funeral home for embalming, preparation, dressing and presentation of the deceased for viewing at the funeral home and/or return to the family home,",
      "Liaising with third parties such as: hospital, nursing home, doctor, coroner, Garda, priest, musicians for the funeral service, florist, embalmer, gravedigger, paper, radio and Internet death notice publications.",
      "Attend, oversee and officiate during the course of the funeral.",
    ],
    wake: "It is possible to have a combination of a private family wake at home followed by a public viewing at the Funeral Home. This combines tradition while also removing the stress of opening your house up to potentially large numbers of visitors.",
    price: "Funeral directors charges start from approximately €2795 with a simple coffin.",
  },
  disbursements: {
    title: "DISBURSEMENTS,",
    text: "Disbursements and expenses are paid on behalf of the family. They can include any or none of the following, depending on the requirements of the family. As part of our service we will discuss the most appropriate elements for you.",
    items: [
      "Grave opening, preparing and closing",
      "Purchase of plot (depends on location) per single plot",
      "Offering to clergy",
      "Offering to the Church helpers etc",
      "Offering for Music at funeral service",
      "Cremation fees (if required)",
      "Local radio death notice announcement",
      "RIP.ie web-based death notice announcement",
      "Floral Tributes Silk & Fresh (Wreaths)",
      "Use of funeral home for removal (wake)",
      "Live Streaming Funeral",
    ],
    appointment: { text: "Make an appointment to discuss any aspect of a funeral on", phone: "0429694951" },
  },
  benefits: {
    title: "Benefits and entitlements following a death",
    paragraphs: [
      "After a bereavement you may need financial support. The Department of Social Protection provides certain once-off payments to help out families during this difficult time. Your local Department of Social Protection’s representative (formerly known as the Community Welfare Officer) deals with some of these payments.",
      "You must have made a certain number of PRSI contributions to be eligible for some social welfare payments. You may be eligible for other payments, if you pass a means test or if you are in urgent need. Time limits apply for many payments, so apply as early as is possible.",
      "You cannot be expected to do everything right away, but if the deceased was getting a social welfare payment or you were claiming for them as a dependant or you were getting a Carer’s Allowance to look after them, it’s important that you notify the Department of Social Protection within the first few days of the death.",
    ],
    link: {
      label: "Check out Citizensinformation.ie for more info",
      href: "http://www.citizensinformation.ie/en/social_welfare/social_welfare_payments/death_related_benefits/benefits_and_entitlements_following_a_death.html",
    },
  },
  creditUnion: {
    title: "Link Credit Union Death Benefits",
    subtitle: "Death Benefit Insurance",
    benefitsTitle: "What are the benefits?",
    benefitsIntro: "If you are a member of a participating member, you are eligible for this insurance provided your premium has been paid and you:",
    benefits: [
      "Are over 16 years of age.",
      "Joined the credit union before 70 years of age.",
      "Remained a member of the credit union.",
      "Are or have been eligible for cover under the Life Savings Policy.",
    ],
    footnote: {
      label: "Persons under 16 years of age may also avail of Death Benefit Insurance - T&Cs apply",
      href: "http://www.creditunion.ie/cu_ins_pay#16",
    },
    benefitsNote: "Once you are covered by this policy and provided annual premiums are paid, your benefit is not affected in any way, even by illness.",
    applyTitle: "What does it cost and how do I apply?",
    applyText: "Please talk to your local credit union about this insurance for application details.",
    link: { label: "Link Credit Union", href: "http://linkcu.ie/death-benefit-insurance/" },
  },
};

export async function getCostsContent(): Promise<CostsContent> {
  return COSTS_CONTENT;
}

// src/lib/services-content.ts
import type { ServicesContent } from "@/types/services";

// Temporary word-for-word copy of the live Our Services page: replace with a WPGraphQL query once the plugin is active
const SERVICES_CONTENT: ServicesContent = {
  seoTitle: "Our Services – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Our Services",
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2015/05/wheat-background.jpg",
      width: 1732,
      height: 1155,
      alt: "",
    },
  },
  serviceList: {
    title: "Our Service",
    // Already used on the home page; the live Our Services page has no photo of its own
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2017/01/Dollarphotoclub_32580706.jpg",
      width: 4128,
      height: 2773,
      alt: "A lit candle beside a wreath of red flowers",
    },
    items: [
      "Funeral Home",
      "Burials",
      "Cremation – Lakelands crematorium, Cavan or Glasnevin",
      "Direct Cremation – from place of death to crematorium available (please phone us for a quotation)",
      "Organising Religious & Civil Funerals",
      "Placement of death notices in newspapers, radio, internet",
      "Fresh & Silk Wreaths & Floral Tributes",
      "Grave opening & closing",
      "Arranging choir or soloist etc",
      "Arranging qualified experienced embalmers",
      "Coffin showroom",
      "Pre paid Funerals Plans",
      "Repatriation (from the UK. We can offer a direct service from place of death to our funeral home. Please phone us for a quotation)",
      "Exhumation",
      "Payment of all third party costs i.e. gravediggers, choir, church, sacristan, alter servers, priest / minister / celebrant etc.",
      "We can provide the family with black ties, candles, candle sticks & crucifix, holy water, condolence books & other items, as required.",
    ],
    note: "We often receive questions concerning repatriation, both from abroad to Ireland and vice versa. Please contact us for more information",
  },
  planned: {
    title: "Planned Funeral Service",
    intro: "First and foremost we advise you ring us to discuss any detail of a funeral and make an apointment",
    questions: [
      {
        question: "DEATH CERTIFICATES WHERE TO GET ONE?",
        paragraphs: [
          "Where death occurs in a hospital, the hospital authorities register the death and a copy of the Certificate may be obtained from the Civil Registration Service. Gate Lodge, Lisdaran, Cavan.",
          "Contact: 049 4371709 or 049 4373272 where the death occurs. Where death occurs at home the next of kin obtains a Certificate as to the cause of death from the doctor attending the deceased and takes the Certificate to his/her local Health Centre. Where a Post Mortem takes place it is the Coroner who registers the death and a copy of the Certificate again may be obtained at the Office of Registration of Deaths & Births,",
        ],
      },
      {
        question: "DO I HAVE TO WAIT UNTIL I HAVE REGISTERED THE DEATH BEFORE ARRANGING THE FUNERAL?",
        paragraphs: [
          "No. Arranging the funeral services involves your Funeral Director discussing with you the type of funeral required, and offering you advice and information as appropriate. This can be done as soon as you have made certain decisions about the funeral e.g. whether it is to be a burial or cremation.",
          "Making an Advance Funeral Arrangements Plan is not the kind of thing you do every day. You might feel a little nervous about discussing the details but feel at ease we have done this many times and will make it as easy as possible",
          "We can meet with you either at your home or in our Funeral Home to discuss the options. All discussions will be conducted in strict confidence.",
          "During our meeting we will focus on what you want; if you prefer cremation or burial, how you are to be dressed, the chosen Church, newspaper announcements, music etc. Once we have determined your exact requirement we will write it down.",
        ],
      },
      {
        question: "WE HAVE NEVER BEEN A RELIGIOUS FAMILY, DO WE HAVE TO HAVE A PRIEST/MINISTER TO TAKE THE SERVICE?",
        paragraphs: [
          "No, there is no requirement to hold a religious funeral service, and there are a number of alternatives. Perhaps a relative or friend could take the service if they feel able to do so. Other members of the congregation could speak or read verses of poems. Ask Clarkes for information how to organise a humanist ceremony.",
        ],
      },
    ],
  },
};

export async function getServicesContent(): Promise<ServicesContent> {
  return SERVICES_CONTENT;
}

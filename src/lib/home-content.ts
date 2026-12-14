// src/lib/home-content.ts
import { CHURCH_LIST } from "@/lib/church-list";
import { mapHref } from "@/lib/map-href";
import type { ContentImage, HomeContent } from "@/types/home";

const UPLOADS = "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2015/05";

const cardImage = (file: string, alt: string): ContentImage => ({
  src: `${UPLOADS}/${file}`,
  width: 845,
  height: 321,
  alt,
});

const roomImage = (file: string, alt: string): ContentImage => ({
  src: `https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2014/08/${file}`,
  width: 610,
  height: 255,
  alt,
});

// Temporary copy of the live home, About and Our Services pages: replace with a WPGraphQL query once the plugin is active
const HOME_CONTENT: HomeContent = {
  seoTitle: "Clarkes Funeral Home | Bailieborough – Funeral Home Cavan",
  hero: {
    title: "Welcome to Clarkes Funeral Home",
    eyebrow: "Family funeral directors since 1928",
    subtitle: "Bailieborough, Co Cavan Ireland, A82 W2H7",
    image: { src: `${UPLOADS}/front.jpg`, width: 1500, height: 630, alt: "The front of Clarkes Funeral Home" },
    primaryLink: { label: "Contact Us", href: "/contact-2" },
    secondaryLink: { label: "Our Services", href: "/our-services" },
  },
  heritage: {
    eyebrow: "Our Family",
    title: "The Clarke family have been providing funeral services since 1928",
    text: "We pride ourselves on a discreet professional service, for all religious denominations in East Cavan and into part of county Meath.",
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2017/01/Dollarphotoclub_32580706.jpg",
      width: 4128,
      height: 2773,
      alt: "A lit candle beside a wreath of red flowers",
    },
    milestones: [
      { year: "1928", text: "Michael Clarke sets up the business, starting with a hardware shop." },
      { year: "1968", text: "Francis Clarke takes over the running of the business." },
      { year: "2002", text: "Francis’s son, Aidan, begins working in the business." },
      { year: "2013", text: "Our purpose built funeral home is officially opened." },
    ],
    link: { label: "History of Clarkes Funeral Directors", href: "/about" },
  },
  servicesHeading: { eyebrow: "How we help", title: "Here for your family" },
  services: [
    {
      title: "Our Services",
      text: "As each funeral is different, we accommodate special requests from families on an individual basis. Our approach is sincere and open in relation to every aspect of the funeral being arranged.",
      link: { label: "See our Funeral Services", href: "/our-services" },
      image: cardImage("IMAGE12.jpg", ""),
    },
    {
      title: "Planned Funeral Service",
      text: "We can meet with you either at your home or in our Funeral Home to discuss the options. All discussions will be conducted in strict confidence.",
      link: { label: "Read More about our Planned Funeral Service", href: "/our-services" },
      image: cardImage("IMAGE1.jpg", ""),
    },
    {
      title: "Costs",
      text: "Funerals are a very personal function and no two are the same.",
      link: { label: "See more about the cost of funeral", href: "/costs" },
      image: cardImage("IMAGE23.jpg", ""),
    },
  ],
  serviceList: {
    items: [
      "Burials",
      "Cremation – Lakelands crematorium, Cavan or Glasnevin",
      "Direct Cremation",
      "Organising Religious & Civil Funerals",
      "Placement of death notices in newspapers, radio, internet",
      "Fresh & Silk Wreaths & Floral Tributes",
      "Grave opening & closing",
      "Arranging choir or soloist",
      "Arranging qualified experienced embalmers",
      "Coffin showroom",
      "Pre paid Funerals Plans",
      "Repatriation",
    ],
  },
  churches: { eyebrow: "Local churches", title: "Church Directions", moreLabel: "Show all churches", items: CHURCH_LIST.map((church) => ({ label: church.name, href: mapHref(church) })) },
  funeralHome: {
    eyebrow: "Bailieborough",
    title: "Funeral Home",
    paragraphs: [
      "We have built a purpose-built funeral home in Bailieborough, which gives bereaved families the choice of using the funeral home or home wakes or the combination of both.",
      "Clarkes Funeral Home is a non-denominational home and welcomes the bereaved to hold religious or civil services, with their own celebrants, should they wish.",
    ],
    images: [
      roomImage("IMG_9384-610x255.jpg", "Inside Clarkes Funeral Home"),
      roomImage("IMG_9343-610x255.jpg", "A room in Clarkes Funeral Home"),
      roomImage("IMG_9334-610x255.jpg", "Another room in Clarkes Funeral Home"),
    ],
    link: { label: "About our Funeral Home", href: "/about" },
  },
};

export async function getHomeContent(): Promise<HomeContent> {
  return HOME_CONTENT;
}

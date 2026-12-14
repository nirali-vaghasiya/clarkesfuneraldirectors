// src/lib/site-content.ts
import type { SiteContent } from "@/types/site";

// Temporary copy of the live site: replace with a WPGraphQL query once the plugin is active
const SITE_CONTENT: SiteContent = {
  name: "Clarkes Funeral Home",
  tagline: "The Clarke family have been providing funeral services since 1928",
  contactTitle: "Speak with our family",
  phone: "042-9694951",
  addressLines: ["Lower Main Street,", "Bailieborough, Co. Cavan", "A82 W2H7"],
  logo: {
    src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2017/01/logo_clarkes_funeral_HOME.png",
    width: 271,
    height: 100,
    alt: "Clarkes Funeral Home, Bailieborough",
  },
  menu: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Our Services", href: "/our-services" },
    { label: "Costs", href: "/costs" },
    { label: "Coffin Selection", href: "/coffin-selection" },
    { label: "Contact", href: "/contact-2" },
  ],
  externalLink: {
    label: "Headstone & Grave Maintanence",
    href: "http://www.clarkesmemorials.ie/",
  },
  credit: { label: "Web design Ireland", href: "http://www.digitalideas.ie" },
};

export async function getSiteContent(): Promise<SiteContent> {
  return SITE_CONTENT;
}

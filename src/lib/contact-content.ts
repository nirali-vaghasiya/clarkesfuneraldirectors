// src/lib/contact-content.ts
import type { ContactContent } from "@/types/contact";

// Temporary word-for-word copy of the live Contact page: replace with a WPGraphQL query once the plugin is active
const CONTACT_CONTENT: ContactContent = {
  seoTitle: "Contact – Clarkes Funeral Home | Bailieborough",
  // Banner title is the menu label; the photo is the one used on the About banner
  hero: {
    title: "Contact",
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2014/08/P6300013.jpg",
      width: 480,
      height: 360,
      alt: "A hearse and a funeral director outside a church",
    },
  },
  title: "Where you can find us",
  subtitle: "Located in the heart of Bailieborough",
  addressLabel: "Address:",
  phoneLabel: "Phone:",
  phonePrefix: "Tel:",
  map: { latitude: 53.9174592, longitude: -6.9722068, zoom: 15 },
};

export async function getContactContent(): Promise<ContactContent> {
  return CONTACT_CONTENT;
}

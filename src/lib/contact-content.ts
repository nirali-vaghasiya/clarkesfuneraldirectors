// src/lib/contact-content.ts
import type { ContactContent } from "@/types/contact";

// Temporary word-for-word copy of the live Contact page: replace with a WPGraphQL query once the plugin is active
const CONTACT_CONTENT: ContactContent = {
  seoTitle: "Contact – Clarkes Funeral Home | Bailieborough",
  title: "Where you can find us",
  subtitle: "Located in the heart of Bailieborough",
  addressLabel: "Address:",
  phoneLabel: "Phone:",
  phonePrefix: "Tel:",
  map: { latitude: 53.9174592, longitude: -6.9722068 },
};

export async function getContactContent(): Promise<ContactContent> {
  return CONTACT_CONTENT;
}

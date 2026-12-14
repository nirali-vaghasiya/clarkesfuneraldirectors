// src/types/contact.ts
export interface ContactContent {
  seoTitle: string;
  title: string;
  subtitle: string;
  addressLabel: string;
  phoneLabel: string;
  phonePrefix: string;
  map: { latitude: number; longitude: number };
}

// src/lib/church-content.ts
import { CHURCH_LIST } from "@/lib/church-list";
import type { ChurchDirectionsContent } from "@/types/church";

const CHURCH_CONTENT: ChurchDirectionsContent = {
  seoTitle: "Church Directions – Clarkes Funeral Home | Bailieborough",
  // Same banner photo as the Our Services and Costs pages
  hero: {
    title: "Church Directions",
    image: {
      src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2015/05/wheat-background.jpg",
      width: 1732,
      height: 1155,
      alt: "",
    },
  },
  linkLabel: "View in a larger map",
  items: CHURCH_LIST,
};

export async function getChurchContent(): Promise<ChurchDirectionsContent> {
  return CHURCH_CONTENT;
}

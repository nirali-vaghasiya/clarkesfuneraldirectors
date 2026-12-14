// src/lib/coffin-content.ts
import type { CoffinContent } from "@/types/coffins";
import type { GalleryItem } from "@/types/gallery";

const UPLOADS = "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2012/04";

function coffin(title: string, file: string, width = 300, height = 300): GalleryItem {
  return { title, image: { src: `${UPLOADS}/${file}`, width, height, alt: title } };
}

// Temporary word-for-word copy of the live Coffin Selection page: replace with a WPGraphQL query once the plugin is active
const COFFIN_CONTENT: CoffinContent = {
  seoTitle: "Coffin Selection – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Coffin Selection",
    text: "We stock a wide range of coffins and caskets, including environmentally-friendly coffins.",
    image: { src: `${UPLOADS}/AdobeStock_101206098.jpeg`, width: 4253, height: 2764, alt: "" },
  },
  items: [
    coffin("The Candela", "c1candalasmall.jpg", 640, 337),
    coffin("The Folletto", "cfollettosmall.jpg", 640, 366),
    coffin("The Cockle", "ccocklesmall.jpg", 640, 334),
    coffin("Antique Rosina", "antique-rosina.jpg"),
    coffin("Callan Bright", "callan-bright.jpg"),
    coffin("Celtic Oak", "celtic-oak.jpg"),
    coffin("Clonmore Mid Oak", "Clonmore-Mid-Oak.jpg"),
    coffin("Glenmore", "glemore.jpg"),
    coffin("Our Lady", "ourlady.jpg"),
    coffin("Padre Pio", "padre-pio.jpg"),
    coffin("Rosina matt finish", "rosina-matt-finish.jpg"),
  ],
  note: "We have a fully stocked showroom for you to make your decision",
};

export async function getCoffinContent(): Promise<CoffinContent> {
  return COFFIN_CONTENT;
}

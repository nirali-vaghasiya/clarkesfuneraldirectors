// src/lib/funeral-home-content.ts
import type { ContentImage } from "@/types/home";
import type { FuneralHomeContent } from "@/types/story";

const UPLOADS = "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads";

const room = (file: string, alt: string): ContentImage => ({ src: `${UPLOADS}/2014/08/${file}`, width: 610, height: 255, alt });

// Text is word for word from the live Funeral Home page; photos are from the live Home and About pages
const FUNERAL_HOME_CONTENT: FuneralHomeContent = {
  seoTitle: "Funeral Home – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Funeral Home",
    image: { src: `${UPLOADS}/2015/05/front.jpg`, width: 1500, height: 630, alt: "The front of Clarkes Funeral Home" },
  },
  // Section titles are our wording; the live page has none
  blocks: [
    {
      title: "Our Purpose-Built Funeral Home",
      text: "We have built a purpose-built funeral home in Bailieborough, which gives bereaved families the choice of using the funeral home or home wakes or the combination of both.",
      image: room("IMG_9384-610x255.jpg", "Clarkes Funeral Home from the outside"),
    },
    {
      title: "Religious or Civil Services",
      text: "Clarkes Funeral Home is a, non-denominational home and welcomes the bereaved to hold religious or civil services, with their own celebrants, should they wish. Aside from its main reception area and viewing rooms, the home also houses a large casket showroom, a preparation room and gents, ladies and disabled toilets.",
      image: room("IMG_9343-610x255.jpg", "A room in Clarkes Funeral Home"),
    },
  ],
};

export async function getFuneralHomeContent(): Promise<FuneralHomeContent> {
  return FUNERAL_HOME_CONTENT;
}

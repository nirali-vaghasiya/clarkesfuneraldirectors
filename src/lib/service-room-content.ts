// src/lib/service-room-content.ts
import type { ServiceRoomContent } from "@/types/story";

const UPLOADS = "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads";

// Text is word for word from the live Service Room page, split into parts; photos are from the live Home and About pages
const SERVICE_ROOM_CONTENT: ServiceRoomContent = {
  seoTitle: "Service Room – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "Service Room",
    image: { src: `${UPLOADS}/2017/01/Dollarphotoclub_32580706.jpg`, width: 4128, height: 2773, alt: "A lit candle beside a wreath of red flowers" },
  },
  // Section titles are our wording; the live page has none
  statementTitle: "In Memory of Michael Clarke",
  statement: "This service room is dedicated to the late Michael Clarke who started the funeral business in 1928 . The idea of the funeral home is too give the people of our area the choice of a home wake or to be waked in a purpose built funeral home.",
  detailsTitle: "Services and Wakes",
  paragraphs: [
    "As a non denominational and a cross community home we welcome the bereaved to hold religious or civil services, with or without their own celebrants. We have a public address system and facilities to play cds etc for a personal farewell. Skype feature available in the service room to connect to family abroad via our broadband connection.",
    "It is possible to have a combination of a private family wake at home followed by a public viewing at the Funeral Home. This combines tradition while also removing the stress of opening your house up to potentially large numbers of visitors. There is plenty of car parking spaces available at the home.",
  ],
  image: { src: `${UPLOADS}/2014/08/IMG_9334-610x255.jpg`, width: 610, height: 255, alt: "A room in Clarkes Funeral Home" },
};

export async function getServiceRoomContent(): Promise<ServiceRoomContent> {
  return SERVICE_ROOM_CONTENT;
}

// src/lib/about-content.ts
import type { AboutContent } from "@/types/about";
import type { ContentImage } from "@/types/home";

const UPLOADS = "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2014/08";

const upload = (file: string, width: number, height: number, alt: string): ContentImage => ({
  src: `${UPLOADS}/${file}`,
  width,
  height,
  alt,
});

// Temporary word-for-word copy of the live About page: replace with a WPGraphQL query once the plugin is active
const ABOUT_CONTENT: AboutContent = {
  seoTitle: "About – Clarkes Funeral Home | Bailieborough",
  hero: {
    title: "About Us",
    text: "The Clarke family have been providing funeral services since 1928. We pride ourselves on a discreet professional service.",
    image: upload("P6300013.jpg", 480, 360, "A hearse and a funeral director outside a church"),
  },
  intro: {
    title: "Our Family Since 1928",
    paragraphs: [
      "We provide a funeral Service for all religious denominations in East Cavan and into part of county Meath.",
      "Our purpose built funeral home was completed in Oct 2012 and officially opened on 13th April 2013 by the president of the Irish Association of Funeral Directors Joanne Cooney.",
    ],
    image: upload("IMG_9384-610x255.jpg", 610, 255, "Clarkes Funeral Home"),
  },
  accreditation: {
    text: "An accredited member of the Irish Association of Funeral Directors –",
    link: { label: "http://www.iafd.ie/", href: "http://www.iafd.ie/" },
    logo: upload("logo-300x60.png", 300, 60, "Irish Association of Funeral Directors"),
  },
  history: {
    title: "History of Clarkes Funeral Directors",
    paragraphs: [
      "Clarke’s Funeral Directors was set up in 1928 by Michael Clarke, who started his business as a hardware shop and then gradually expanded into groceries and feed stuffs. Alongside his undertaking service, he also ran a public house, which continued to operate until 1999.",
      "When Clarke’s Funeral Directors started trading, there were eight other undertakers in Bailieborough. Michael was the first to have a motor hearse in the local area and would regularly hire out this hearse to different undertakers locally, on an as needed basis. This service continued into the late eighties, as many funeral directors did not own their own hearse.",
      "Michael Clarke passed away in 1968 and a young Francis Clarke took over the running of the business to the present day. He is assisted today by his son, Aidan, who has been working in the business since 2002. Both Francis and Aidan still run the hardware shop. A brand new service room was opened in October 2012.",
      "Clarke’s are an accredited member of the Irish Association of Funeral Directors and pleased to serve the people of the area, carrying on a family tradition of undertaking in a professional and respectful way.",
    ],
    images: [
      upload("sheilas-pictures.1a.jpg", 334, 480, "Michael Clarke, Lr. Main Street, Bailieborough. (Maio, Tierworker)"),
      upload("P8180061.jpg", 360, 480, "Two members of the Clarke family in dark suits"),
      upload("WSMITH.jpg", 500, 357, "Willie Smith and Colm Clarke, 1950s"),
    ],
  },
  funeralHome: {
    title: "Funeral Home",
    paragraphs: [
      "We have built a purpose-built funeral home in Bailieborough, which gives bereaved families the choice of using the funeral home or home wakes or the combination of both.",
      "Clarkes Funeral Home is a, non-denominational home and welcomes the bereaved to hold religious or civil services, with their own celebrants, should they wish. Aside from its main reception area and viewing rooms, the home also houses a large casket showroom, a preparation room and gents, ladies and disabled toilets.",
    ],
    images: [
      upload("IMG_9343-610x255.jpg", 610, 255, "A room in Clarkes Funeral Home"),
      upload("IMG_9334-610x255.jpg", 610, 255, "Another room in Clarkes Funeral Home"),
    ],
  },
  serviceRoom: {
    title: "Service Room",
    paragraphs: [
      "This service room is dedicated to the late Michael Clarke who started the funeral business in 1928 . The idea of the funeral home is too give the people of our area the choice of a home wake or to be waked in a purpose built funeral home.",
      "As a non denominational and a cross community home we welcome the bereaved to hold religious or civil services, with or without their own celebrants. We have a public address system and facilities to play cds etc for a personal farewell. Skype feature available in the service room to connect to family abroad via our broadband connection.",
      "It is possible to have a combination of a private family wake at home followed by a public viewing at the Funeral Home. This combines tradition while also removing the stress of opening your house up to potentially large numbers of visitors. There is plenty of car parking spaces available at the home.",
    ],
  },
};

export async function getAboutContent(): Promise<AboutContent> {
  return ABOUT_CONTENT;
}

// src/lib/map-about.ts
// Turns the WPGraphQL answer into About page sections; a section without data is left out
import { toPageHero, toParagraphs, toSeoTitle } from "@/lib/map-page";
import { toImage, toLink, toText } from "@/lib/wp-fields";
import type { AboutContent } from "@/types/about";
import type { ContentImage } from "@/types/home";
import type { WpAboutData, WpAboutFields } from "@/types/wp-about";

const toGallery = (gallery: WpAboutFields["historyImages"]): ContentImage[] =>
  (gallery?.nodes ?? []).map((node) => toImage({ node })).filter((image) => image !== undefined);

function toIntro(fields: WpAboutFields): AboutContent["intro"] {
  const title = toText(fields.familyTitle);
  const paragraphs = toParagraphs(fields.familyDescription);
  const image = toImage(fields.familyImage);
  const text = toText(fields.accreditationText);
  const logo = toImage(fields.accreditationLogo);
  const link = toLink(fields.accreditationLink);
  const accreditation = text || logo || link ? { text, logo, link } : undefined;
  if (!title && !paragraphs.length && !image && !accreditation) return undefined;
  return { title, paragraphs, image, accreditation };
}

function toStory(heading: string | null, html: string | null, gallery: WpAboutFields["historyImages"]) {
  const title = toText(heading);
  const paragraphs = toParagraphs(html);
  const images = toGallery(gallery);
  return title || paragraphs.length || images.length ? { title, paragraphs, images } : undefined;
}

function toServiceRoom(fields: WpAboutFields): AboutContent["serviceRoom"] {
  const title = toText(fields.serviceRoomTitle);
  const paragraphs = (fields.serviceRoomCards ?? []).map((card) => toText(card.cardDescription)).filter(Boolean);
  return paragraphs.length ? { title, paragraphs } : undefined;
}

export function mapAboutContent(data: WpAboutData | null): AboutContent {
  const seoTitle = toSeoTitle(data?.nodeByUri?.title, data?.generalSettings.title);
  const fields = data?.nodeByUri?.aboutPageHeadless;
  const hero = toPageHero(data?.nodeByUri?.pageCommonHeadless);
  if (!fields) return { seoTitle, hero };
  return {
    seoTitle,
    hero,
    intro: toIntro(fields),
    history: toStory(fields.historyTitle, fields.historyDescription, fields.historyImages),
    funeralHome: toStory(fields.funeralHomeTitle, fields.funeralHomeDescription, fields.funeralHomeImages),
    serviceRoom: toServiceRoom(fields),
  };
}

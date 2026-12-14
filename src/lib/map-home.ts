// src/lib/map-home.ts
// Turns the WPGraphQL answer into home page sections; a section without data is left out
import { toImage, toLink, toText } from "@/lib/wp-fields";
import type { HomeContent } from "@/types/home";
import type { WpHomeData, WpHomeFields } from "@/types/wp-home";

function toHero(fields: WpHomeFields): HomeContent["hero"] {
  const title = toText(fields.heroTitle);
  const image = toImage(fields.heroBackgroundImage);
  if (!title && !image) return undefined;
  return {
    title,
    image,
    eyebrow: toText(fields.heroEyebrow),
    subtitle: toText(fields.heroDescription),
    primaryLink: toLink(fields.heroPrimaryButton),
    secondaryLink: toLink(fields.heroSecondaryButton),
  };
}

function toHeritage(fields: WpHomeFields): HomeContent["heritage"] {
  const title = toText(fields.familyTitle);
  const text = toText(fields.familyDescription);
  const milestones = (fields.familyTimeline ?? [])
    .map((row) => ({ year: toText(row.timelineYear), text: toText(row.timelineDescription) }))
    .filter((row) => row.year || row.text);
  if (!title && !text && !milestones.length) return undefined;
  return {
    title,
    text,
    milestones,
    eyebrow: toText(fields.familyEyebrow),
    image: toImage(fields.familyImage),
    link: toLink(fields.familyButton),
  };
}

function toServices(fields: WpHomeFields): HomeContent["services"] {
  const cards = (fields.helpCards ?? [])
    .map((card) => ({
      title: toText(card.cardTitle),
      text: toText(card.cardDescription),
      image: toImage(card.cardImage),
      link: toLink(card.cardButton),
    }))
    .filter((card) => card.title);
  if (!cards.length) return undefined;
  return { eyebrow: toText(fields.helpEyebrow), title: toText(fields.helpTitle), cards };
}

export function mapHomeContent(data: WpHomeData | null): HomeContent {
  const seoTitle = [data?.generalSettings.title, data?.generalSettings.description]
    .map((part) => toText(part).replace(/\s+/g, " "))
    .filter(Boolean)
    .join(" – ");
  const fields = data?.nodeByUri?.homePageHeadless;
  if (!fields) return { seoTitle, ribbon: [] };
  return {
    seoTitle,
    hero: toHero(fields),
    ribbon: (fields.ribbonItems ?? []).map((row) => toText(row.ribbonItemText)).filter(Boolean),
    heritage: toHeritage(fields),
    services: toServices(fields),
  };
}

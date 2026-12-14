// src/lib/map-services.ts
// Turns the WPGraphQL answer into Our Services sections; a section without data is left out
import { toPageHero, toParagraphs, toSeoTitle } from "@/lib/map-page";
import { toImage, toText } from "@/lib/wp-fields";
import type { ServicesContent } from "@/types/services";
import type { WpServicesData, WpServicesFields } from "@/types/wp-services";

function toServiceList(fields: WpServicesFields): ServicesContent["serviceList"] {
  const title = toText(fields.serviceTitle);
  const note = toText(fields.serviceNote);
  const image = toImage(fields.serviceImage);
  const items = (fields.serviceList ?? []).map((row) => toText(row.serviceName)).filter(Boolean);
  return title || note || image || items.length ? { title, note, image, items } : undefined;
}

function toPlanned(fields: WpServicesFields): ServicesContent["planned"] {
  const title = toText(fields.plannedTitle);
  const intro = toText(fields.plannedDescription);
  const questions = (fields.plannedQuestions ?? [])
    .map((row) => ({ question: toText(row.question), paragraphs: toParagraphs(row.answer) }))
    .filter((row) => row.question);
  return title || intro || questions.length ? { title, intro, questions } : undefined;
}

export function mapServicesContent(data: WpServicesData | null): ServicesContent {
  const page = data?.nodeByUri;
  const fields = page?.ourServicesPageHeadless;
  return {
    seoTitle: toSeoTitle(page?.title, data?.generalSettings.title),
    hero: toPageHero(page?.pageCommonHeadless),
    serviceList: fields ? toServiceList(fields) : undefined,
    planned: fields ? toPlanned(fields) : undefined,
  };
}

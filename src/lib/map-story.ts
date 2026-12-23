// src/lib/map-story.ts
// Turns the WPGraphQL answers into page sections; a section without data is left out
import { toPageHero, toParagraphs, toSeoTitle } from "@/lib/map-page";
import { toImage, toText } from "@/lib/wp-fields";
import type { FuneralHomeContent, HistoryContent, ServiceRoomContent, Statement, StoryBlock } from "@/types/story";
import type { WpFuneralHomeData, WpHistoryData, WpServiceRoomData, WpStoryPage } from "@/types/wp-story";

const toPage = (data: WpStoryPage<object> | null) => ({
  seoTitle: toSeoTitle(data?.nodeByUri?.title, data?.generalSettings.title),
  hero: toPageHero(data?.nodeByUri?.pageCommonHeadless),
});

function toStatement(heading: string | null, value: string | null): Statement | undefined {
  const title = toText(heading);
  const text = toText(value);
  return title || text ? { title, text } : undefined;
}

const hasContent = (block: StoryBlock) => Boolean(block.title || block.paragraphs.length || block.image);

export function mapFuneralHome(data: WpFuneralHomeData | null): FuneralHomeContent {
  const rows = data?.nodeByUri?.funeralHomePageHeadless?.funeralBlocks ?? [];
  const blocks = rows.map((row) => ({
    title: toText(row.blockTitle),
    paragraphs: toParagraphs(row.blockDescription),
    image: toImage(row.blockImage),
  }));
  return { ...toPage(data), blocks: blocks.filter(hasContent) };
}

export function mapHistory(data: WpHistoryData | null): HistoryContent {
  const fields = data?.nodeByUri?.historyPageHeadless;
  if (!fields) return toPage(data);
  const story = {
    title: toText(fields.storyTitle),
    paragraphs: toParagraphs(fields.storyDescription),
    images: (fields.storyImages?.nodes ?? []).map((node) => toImage({ node })).filter((image) => image !== undefined),
  };
  return {
    ...toPage(data),
    story: story.title || story.paragraphs.length || story.images.length ? story : undefined,
    closing: toStatement(fields.closingTitle, fields.closingDescription),
  };
}

export function mapServiceRoom(data: WpServiceRoomData | null): ServiceRoomContent {
  const fields = data?.nodeByUri?.serviceRoomPageHeadless;
  if (!fields) return toPage(data);
  const services = {
    title: toText(fields.servicesTitle),
    paragraphs: toParagraphs(fields.servicesDescription),
    image: toImage(fields.servicesImage),
  };
  return {
    ...toPage(data),
    memory: toStatement(fields.memoryTitle, fields.memoryDescription),
    services: hasContent(services) ? services : undefined,
  };
}

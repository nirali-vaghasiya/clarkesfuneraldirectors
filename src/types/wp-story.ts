// src/types/wp-story.ts
// Raw WPGraphQL answers for the Funeral Home, History and Service Room pages
import type { WpHeroFields } from "@/types/wp-hero";
import type { WpImageField } from "@/types/wp-site";

type Text = string | null;

export type WpStoryPage<Fields> = {
  generalSettings: { title: Text };
  nodeByUri: ({ title?: Text; pageCommonHeadless?: WpHeroFields | null } & Fields) | null;
};

export type WpFuneralHomeData = WpStoryPage<{
  funeralHomePageHeadless?: {
    funeralBlocks: { blockTitle: Text; blockDescription: Text; blockImage: WpImageField | null }[] | null;
  } | null;
}>;

export type WpHistoryData = WpStoryPage<{
  historyPageHeadless?: {
    storyTitle: Text;
    storyDescription: Text;
    storyImages: { nodes: WpImageField["node"][] } | null;
    closingTitle: Text;
    closingDescription: Text;
  } | null;
}>;

export type WpServiceRoomData = WpStoryPage<{
  serviceRoomPageHeadless?: {
    memoryTitle: Text;
    memoryDescription: Text;
    servicesTitle: Text;
    servicesDescription: Text;
    servicesImage: WpImageField | null;
  } | null;
}>;

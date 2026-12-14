// src/components/events/EventsHero.tsx
import { SubHero } from "@/components/ui/SubHero";
import type { ContentImage } from "@/types/home";

type Props = { title: string; text?: string };

// Same banner as the other inner pages; the photo is a placeholder until the admin sets one
const HERO_IMAGE: ContentImage = {
  src: "https://clarkesfuneraldirectors.getkgkrunch.com/wp-content/uploads/2014/08/P6300013.jpg",
  width: 480,
  height: 360,
  alt: "A hearse and a funeral director outside a church",
};

export default function EventsHero({ title, text }: Props) {
  return <SubHero title={title} text={text} image={HERO_IMAGE} imagePosition="object-[center_72%]" />;
}

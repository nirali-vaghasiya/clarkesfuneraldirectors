// src/components/events/EventsHero.tsx
import { SubHero } from "@/components/ui/SubHero";
import type { EventsBanner } from "@/types/site";

// title and text: given on a single event; the list views take them from WordPress
type Props = { title?: string; text?: string; hero?: EventsBanner };

export default function EventsHero({ title, text, hero }: Props) {
  // "Events" is a plain label, so the page keeps its heading while the banner is empty
  return (
    <SubHero
      title={title || hero?.title || "Events"}
      text={text ?? hero?.text}
      image={hero?.image}
      imagePosition="object-[center_72%]"
    />
  );
}

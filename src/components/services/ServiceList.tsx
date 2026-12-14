// src/components/services/ServiceList.tsx
import { ServicePhoto } from "@/components/services/ServicePhoto";
import { MarkedList } from "@/components/ui/MarkedList";
import { Ornament } from "@/components/ui/Ornament";
import type { ServicesContent } from "@/types/services";
import { H2 } from "@/lib/typography";

// Entries longer than this are full sentences and need the whole width
const LONG_ITEM_LENGTH = 80;

export function ServiceList({ serviceList }: { serviceList: ServicesContent["serviceList"] }) {
  const { title, items, note, image } = serviceList;
  const names = items.filter((item) => item.length <= LONG_ITEM_LENGTH);
  const details = items.filter((item) => item.length > LONG_ITEM_LENGTH);

  return (
    <section className="grid bg-bg lg:grid-cols-[1fr_1.25fr]">
      <ServicePhoto image={image} note={note} />
      <div className="px-4 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
        <h2 className={`${H2} text-ink-dark`}>{title}</h2>
        <Ornament className="mt-5" />
        <MarkedList items={names} className="mt-8 sm:columns-2" />
        <MarkedList items={details} tone="quiet" className="mt-4 border-t border-border pt-6" />
      </div>
    </section>
  );
}

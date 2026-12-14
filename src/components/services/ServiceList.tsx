// src/components/services/ServiceList.tsx
import { ServicePhoto } from "@/components/services/ServicePhoto";
import { MarkedList } from "@/components/ui/MarkedList";
import { Ornament } from "@/components/ui/Ornament";
import type { ServiceListContent } from "@/types/services";
import { BODY, H2 } from "@/lib/typography";

// Entries longer than this are full sentences and need the whole width
const LONG_ITEM_LENGTH = 80;

export function ServiceList({ serviceList }: { serviceList: ServiceListContent }) {
  const { title, items, note, image } = serviceList;
  const names = items.filter((item) => item.length <= LONG_ITEM_LENGTH);
  const details = items.filter((item) => item.length > LONG_ITEM_LENGTH);

  return (
    <section className={`grid bg-bg ${image ? "lg:grid-cols-[1fr_1.25fr]" : ""}`}>
      {image && <ServicePhoto image={image} note={note} />}
      <div className="px-4 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
        {title && (
          <>
            <h2 className={`${H2} text-ink-dark`}>{title}</h2>
            <Ornament className="mt-5" />
          </>
        )}
        {names.length > 0 && <MarkedList items={names} className="mt-8 sm:columns-2" />}
        {details.length > 0 && <MarkedList items={details} tone="quiet" className="mt-4 border-t border-border pt-6" />}
        {/* Without a photo the note closes the list */}
        {!image && note && <p className={`mt-6 ${BODY} text-muted italic`}>{note}</p>}
      </div>
    </section>
  );
}

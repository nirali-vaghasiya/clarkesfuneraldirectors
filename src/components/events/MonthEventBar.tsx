// src/components/events/MonthEventBar.tsx
import Image from "next/image";
import Link from "next/link";
import type { Segment } from "@/lib/monthLayout";

// A bar in the month grid. Hover or keyboard focus shows a small card, like in WordPress.
export default function MonthEventBar({ seg }: { seg: Segment }) {
  const { event } = seg;
  const multiDay = event.start.slice(0, 10) !== event.end.slice(0, 10);
  // Bars on the right half open the card to the left so it stays on screen
  const cardSide = seg.startCol > 3 ? "right-0" : "left-0";

  return (
    <div
      className="group pointer-events-auto relative mx-0.5 min-w-0"
      style={{ gridColumn: `${seg.startCol + 1} / ${seg.endCol + 2}`, gridRow: seg.lane + 1 }}
    >
      <Link
        href={`/event/${event.slug}`}
        className={`block truncate px-2 text-xs leading-5 ${multiDay ? "bg-gray-300" : ""} ${
          seg.isStart ? "rounded-l" : ""
        } ${seg.isEnd ? "rounded-r" : ""}`}
      >
        {event.title}
      </Link>

      <div
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-20 hidden w-64 border bg-white p-3 text-xs md:group-focus-within:block md:group-hover:block ${cardSide}`}
      >
        {event.image && (
          <Image
            src={event.image.url}
            alt=""
            width={event.image.width}
            height={event.image.height}
            sizes="256px"
            className="mb-2 h-auto w-full"
          />
        )}
        <p>{event.schedule}</p>
        <p className="mt-1 text-sm font-bold">{event.title}</p>
        {event.excerpt && <p className="mt-1">{event.excerpt}</p>}
      </div>
    </div>
  );
}

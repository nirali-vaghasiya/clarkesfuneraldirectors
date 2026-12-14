// src/components/events/EventsBottomNav.tsx
import Link from "next/link";
import type { EventsNavModel } from "@/lib/events-nav";

type Props = { nav: EventsNavModel };

function Side({ href, children }: { href: string | null; children: string }) {
  if (!href) return <span className="text-gray-300">{children}</span>;
  return <Link href={href}>{children}</Link>;
}

export default function EventsBottomNav({ nav }: Props) {
  return (
    <nav aria-label="Events navigation" className="mt-8 flex justify-between border-t pt-6">
      <Side href={nav.bottomPrevHref}>{`‹ ${nav.labels.prev}`}</Side>
      <Side href={nav.bottomNextHref}>{`${nav.labels.next} ›`}</Side>
    </nav>
  );
}

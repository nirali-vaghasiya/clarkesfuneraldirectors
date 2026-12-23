// src/components/events/EventsBottomNav.tsx
import Link from "next/link";
import type { EventsNavModel } from "@/lib/events-nav";
import styles from "./EventsPage.module.css";

type Props = { nav: EventsNavModel };

function Side({ href, children }: { href: string | null; children: string }) {
  if (!href) return <span className={styles.bottomOff}>{children}</span>;
  return (
    <Link href={href} prefetch={false} rel="nofollow" className={styles.bottomLink}>
      {children}
    </Link>
  );
}

export default function EventsBottomNav({ nav }: Props) {
  return (
    <nav aria-label="Events navigation" className={styles.bottomNav}>
      <Side href={nav.bottomPrevHref}>{`‹ ${nav.labels.prev}`}</Side>
      <Side href={nav.bottomNextHref}>{`${nav.labels.next} ›`}</Side>
    </nav>
  );
}

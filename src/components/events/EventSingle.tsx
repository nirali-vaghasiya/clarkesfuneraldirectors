// src/components/events/EventSingle.tsx
import Image from "next/image";
import Link from "next/link";
import type { EventDetail } from "@/types/events";
import type { EventsBanner } from "@/types/site";
import CalendarMenu from "./CalendarMenu";
import EventDetailsBox from "./EventDetailsBox";
import EventsHero from "./EventsHero";
import pageStyles from "./EventsPage.module.css";
import styles from "./EventSingle.module.css";

export default function EventSingle({ event, banner }: { event: EventDetail; banner?: EventsBanner }) {
  return (
    <main className={pageStyles.main}>
      <EventsHero title={event.title} text={event.schedule} hero={banner} />

      <div className={`${pageStyles.container} ${pageStyles.body}`}>
        {event.is_past && <p className={styles.past}>This event has passed.</p>}

        <div className={styles.layout}>
          <EventDetailsBox event={event} />

          <article className={styles.article}>
            {event.image && (
              <Image
                src={event.image.url}
                alt={event.image.alt || event.title}
                width={event.image.width}
                height={event.image.height}
                sizes="(min-width: 768px) 66vw, 100vw"
                className={styles.image}
                priority
              />
            )}

            <div className={styles.content} dangerouslySetInnerHTML={{ __html: event.content }} />

            <div className={styles.actions}>
              <CalendarMenu label="Add to calendar" links={event.calendar_links} />
            </div>

            <Link href="/events" className={styles.back}>
              &laquo; All events
            </Link>
          </article>
        </div>
      </div>
    </main>
  );
}

// src/components/events/EventSingleSkeleton.tsx
import EventsSkeletonBlock from "./EventsSkeletonBlock";
import EventsHero from "./EventsHero";
import pageStyles from "./EventsPage.module.css";
import styles from "./EventSingle.module.css";

export default function EventSingleSkeleton() {
  return (
    <main className={pageStyles.main}>
      <EventsHero title="Loading event" />
      <div className={`${pageStyles.container} ${pageStyles.body}`}>
        <div className={styles.layout}>
          <EventsSkeletonBlock label="Loading event" height="16rem" />
          <div>
            <EventsSkeletonBlock label="Loading event" width="50%" height="1.25rem" />
            <div style={{ marginTop: "1.5rem" }}>
              <EventsSkeletonBlock label="Loading event" height="16rem" />
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <EventsSkeletonBlock label="Loading event" height="6rem" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

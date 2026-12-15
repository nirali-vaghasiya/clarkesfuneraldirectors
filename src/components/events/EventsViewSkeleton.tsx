// src/components/events/EventsViewSkeleton.tsx
import EventsSkeletonBlock from "./EventsSkeletonBlock";
import { SubHeroSkeleton } from "@/components/ui/SubHeroSkeleton";
import listStyles from "./EventList.module.css";
import styles from "./EventsPage.module.css";

export default function EventsViewSkeleton() {
  return (
    <main className={styles.main}>
      <SubHeroSkeleton />
      <div className={`${styles.container} ${styles.body}`}>
        <EventsSkeletonBlock label="Loading events" height="4.5rem" />
        <div style={{ marginTop: "2rem" }}>
          <EventsSkeletonBlock label="Loading events" width="10rem" height="2rem" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className={listStyles.card}>
            <EventsSkeletonBlock label="Loading events" width="4.25rem" height="4.5rem" />
            <div className={listStyles.info}>
              <EventsSkeletonBlock label="Loading events" width="50%" height="1rem" />
              <div style={{ marginTop: "0.75rem" }}>
                <EventsSkeletonBlock label="Loading events" width="70%" height="1.5rem" />
              </div>
              <div style={{ marginTop: "0.75rem" }}>
                <EventsSkeletonBlock label="Loading events" height="3.5rem" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

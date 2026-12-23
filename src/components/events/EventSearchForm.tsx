// src/components/events/EventSearchForm.tsx
import styles from "./EventsPage.module.css";

// Plain GET form: no client JavaScript needed. It stays on the current view and date.
type Props = { action: string; defaultValue?: string };

export default function EventSearchForm({ action, defaultValue = "" }: Props) {
  return (
    <form action={action} method="get" role="search" className={styles.search}>
      <input
        type="search"
        name="tribe-bar-search"
        defaultValue={defaultValue}
        placeholder="Search for events"
        aria-label="Search for events"
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Find Events
      </button>
    </form>
  );
}

// src/components/events/EventSearchForm.tsx
import styles from "./EventsPage.module.css";

// Plain GET form: no client JavaScript needed. It stays on the current view and date.
type Props = { action: string; defaultValue?: string; hidden?: Record<string, string> };

export default function EventSearchForm({ action, defaultValue = "", hidden = {} }: Props) {
  return (
    <form action={action} method="get" role="search" className={styles.search}>
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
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

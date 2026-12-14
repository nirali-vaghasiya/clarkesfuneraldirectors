// src/components/events/EventsEmptyMessage.tsx
import styles from "./EventsPage.module.css";

export default function EventsEmptyMessage({ message }: { message: string }) {
  return (
    <div role="status" className={styles.empty}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="5" width="18" height="16" />
        <path d="M3 10h18M8 3v4M16 3v4M9.5 13.5l5 5M14.5 13.5l-5 5" />
      </svg>
      <p>{message}</p>
    </div>
  );
}

// src/components/events/EventsSkeletonBlock.tsx
import styles from "./EventSingle.module.css";

type Props = { label: string; width?: string; height: string };

// Grey pulsing block, sized by the caller
export default function EventsSkeletonBlock({ label, width = "100%", height }: Props) {
  return <div role="status" aria-label={label} className={styles.skel} style={{ width, height }} />;
}

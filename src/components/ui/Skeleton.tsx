// src/components/ui/Skeleton.tsx
type Props = { className?: string; label?: string };

export function Skeleton({ className = "", label = "Loading" }: Props) {
  return <div role="status" aria-label={label} className={`bg-tint motion-safe:animate-pulse ${className}`} />;
}

// Default export too, so both import styles work
export default Skeleton;

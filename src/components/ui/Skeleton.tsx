// src/components/ui/Skeleton.tsx
type Props = { className?: string; label?: string };

export default function Skeleton({ className = "", label = "Loading" }: Props) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`bg-gray-200 motion-safe:animate-pulse ${className}`}
    />
  );
}

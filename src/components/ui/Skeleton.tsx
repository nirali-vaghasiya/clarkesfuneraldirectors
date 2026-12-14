// src/components/ui/Skeleton.tsx
export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-border motion-reduce:animate-none ${className}`} />;
}

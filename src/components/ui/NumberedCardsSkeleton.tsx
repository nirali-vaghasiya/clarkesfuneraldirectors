// src/components/ui/NumberedCardsSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function NumberedCardsSkeleton({ className = "" }: { className?: string }) {
  return (
    <div role="status" aria-label="Loading cards" className={`mx-auto mt-12 grid max-w-2xl gap-10 lg:mt-16 lg:max-w-none lg:gap-8 ${className}`}>
      <Skeleton className="h-56 rounded-3xl" />
      <Skeleton className="h-56 rounded-3xl" />
      <Skeleton className="h-56 rounded-3xl" />
    </div>
  );
}

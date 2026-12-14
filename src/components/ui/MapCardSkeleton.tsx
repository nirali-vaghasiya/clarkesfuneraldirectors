// src/components/ui/MapCardSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function MapCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border">
      <Skeleton className="h-52 sm:h-60" />
      <div className="flex flex-col items-center gap-3 px-4 py-6">
        <Skeleton className="size-11 rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
      </div>
    </div>
  );
}

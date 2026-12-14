// src/components/home/ServiceCardSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function ServiceCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-bg">
      <Skeleton className="aspect-[3/2] rounded-none" />
      <div className="space-y-4 p-6 lg:p-8">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-11 w-full rounded-full" />
      </div>
    </div>
  );
}

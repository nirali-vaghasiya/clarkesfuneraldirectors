// src/components/services/ServiceListSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function ServiceListSkeleton() {
  return (
    <div role="status" aria-label="Loading list of services" className="grid lg:grid-cols-[1fr_1.25fr]">
      <Skeleton className="min-h-[28rem] rounded-none lg:min-h-full" />
      <div className="px-4 py-14 sm:px-10 lg:px-14 lg:py-20 xl:px-20">
        <Skeleton className="h-20 w-64 max-w-full" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 12 }, (_, index) => (
            <Skeleton key={index} className="h-8" />
          ))}
        </div>
        <Skeleton className="mt-8 h-64" />
      </div>
    </div>
  );
}

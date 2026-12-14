// src/components/home/HomeHeritageSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function HomeHeritageSkeleton() {
  return (
    <div role="status" aria-label="Loading family history section" className="grid lg:grid-cols-2">
      <Skeleton className="h-72 rounded-none sm:h-96 lg:h-auto" />
      <div className="space-y-6 px-4 py-14 sm:px-10 lg:px-16 lg:py-24">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-16 w-full" />
        <div className="grid gap-8 sm:grid-cols-2">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-24" />
          ))}
        </div>
      </div>
    </div>
  );
}

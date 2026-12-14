// src/components/ui/PostCardSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

export function PostCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-border bg-bg">
      <Skeleton className="aspect-video rounded-none" />
      <div className="flex flex-col gap-4 p-4 min-[375px]:p-6">
        <Skeleton className="h-14 rounded-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-28" />
        <Skeleton className="h-6 w-1/3" />
      </div>
    </div>
  );
}

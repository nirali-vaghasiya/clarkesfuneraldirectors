// src/components/events/EventSingleSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function EventSingleSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <Skeleton label="Loading event" className="h-64 w-full" />
        <div className="space-y-4">
          <Skeleton label="Loading event" className="h-9 w-2/3" />
          <Skeleton label="Loading event" className="h-5 w-1/2" />
          <Skeleton label="Loading event" className="h-64 w-full" />
          <Skeleton label="Loading event" className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}

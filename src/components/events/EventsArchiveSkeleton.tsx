// src/components/events/EventsArchiveSkeleton.tsx
import Skeleton from "@/components/ui/Skeleton";

export default function EventsArchiveSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Skeleton label="Loading events" className="h-11 w-full" />
      <Skeleton label="Loading events" className="mt-8 h-8 w-40" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex gap-6 py-6">
          <Skeleton label="Loading events" className="h-16 w-16 shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton label="Loading events" className="h-4 w-1/2" />
            <Skeleton label="Loading events" className="h-6 w-2/3" />
            <Skeleton label="Loading events" className="h-16 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

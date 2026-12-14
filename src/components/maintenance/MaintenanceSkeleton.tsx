// src/components/maintenance/MaintenanceSkeleton.tsx
import { Skeleton } from "@/components/ui/Skeleton";

// Same layout as the real page: a centred heading and two text lines
export function MaintenanceSkeleton() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <Skeleton className="h-12 w-full max-w-xl" />
      <Skeleton className="h-4 w-full max-w-md" />
      <Skeleton className="h-4 w-full max-w-sm" />
    </main>
  );
}

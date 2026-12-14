// src/components/ui/EmptyState.tsx
import { Ornament } from "@/components/ui/Ornament";
import { LEAD } from "@/lib/typography";

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center">
      <Ornament />
      <p className={`${LEAD} text-ink-dark`}>{message}</p>
    </div>
  );
}

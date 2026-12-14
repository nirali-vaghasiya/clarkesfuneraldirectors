// src/components/home/ChurchCard.tsx
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PinIcon } from "@/components/ui/PinIcon";
import type { LinkItem } from "@/types/site";

export function ChurchCard({ church }: { church: LinkItem }) {
  return (
    <a href={church.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-bg p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-soft hover:shadow-lg">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint text-accent-deep transition-colors duration-300 group-hover:bg-primary-alt group-hover:text-bg">
        <PinIcon />
      </span>
      <span className="flex-1 font-serif text-lg leading-snug text-ink-dark">{church.label}</span>
      <span className="shrink-0 text-accent-deep transition-transform duration-300 group-hover:translate-x-1">
        <ArrowIcon />
      </span>
      <span className="sr-only">(map opens in a new tab)</span>
    </a>
  );
}

// src/components/ui/NumberedCards.tsx
import { NumberBadge } from "@/components/ui/NumberBadge";
import { BODY } from "@/lib/typography";

export function NumberedCards({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`mx-auto mt-12 grid max-w-2xl gap-10 lg:mt-16 lg:max-w-none lg:gap-8 ${className}`}>
      {items.map((text, index) => (
        <div key={index} className="relative rounded-3xl border border-border bg-bg-alt px-5 pt-12 pb-7 shadow-md transition duration-500 hover:-translate-y-1 hover:border-accent-soft hover:shadow-xl motion-reduce:transform-none sm:px-6 lg:px-8 lg:pb-9">
          <NumberBadge number={index + 1} className="absolute -top-7 left-5 sm:left-6 lg:left-8" />
          <p className={`${BODY} break-words text-muted`}>{text}</p>
        </div>
      ))}
    </div>
  );
}

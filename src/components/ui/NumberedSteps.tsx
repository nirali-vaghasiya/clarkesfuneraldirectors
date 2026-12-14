// src/components/ui/NumberedSteps.tsx
import { NumberBadge } from "@/components/ui/NumberBadge";
import { BODY } from "@/lib/typography";

export function NumberedSteps({ items }: { items: string[] }) {
  return (
    <ol>
      {items.map((text, index) => (
        <li key={index} className="group relative flex gap-4 pb-8 last:pb-0 sm:gap-7 lg:pb-10">
          {/* The line joins the numbers, so the four read as one service */}
          <span aria-hidden="true" className="absolute top-14 bottom-0 left-7 w-px bg-accent-soft group-last:hidden" />
          <NumberBadge number={index + 1} className="shrink-0" />
          <p className={`min-w-0 pt-3 ${BODY} break-words text-muted`}>{text}</p>
        </li>
      ))}
    </ol>
  );
}

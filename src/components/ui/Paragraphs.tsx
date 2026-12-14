// src/components/ui/Paragraphs.tsx
import { BODY } from "@/lib/typography";
export function Paragraphs({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`space-y-5 ${BODY} text-muted ${className}`}>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  );
}

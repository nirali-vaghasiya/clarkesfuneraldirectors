// src/components/ui/MarkedList.tsx
interface MarkedListProps {
  items: string[];
  className?: string;
  // "quiet" is for long sentences, "strong" for short names
  tone?: "strong" | "quiet";
  // A footnote mark placed right after the first item
  firstItemMark?: React.ReactNode;
}

export function MarkedList({ items, className = "", tone = "strong", firstItemMark }: MarkedListProps) {
  const text = tone === "quiet" ? "text-[0.9375rem] leading-7 text-muted" : "font-serif text-xl leading-7 font-semibold text-ink-dark";

  return (
    <ul className={`gap-x-8 ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="group flex break-inside-avoid items-baseline gap-3 pb-4">
          <span aria-hidden="true" className="size-2 shrink-0 rotate-45 border border-accent transition-all duration-500 group-hover:rotate-[225deg] group-hover:bg-accent motion-reduce:transform-none" />
          <span className={`min-w-0 break-words transition duration-300 group-hover:translate-x-1 group-hover:text-accent-deep motion-reduce:transform-none ${text}`}>
            {item}
            {index === 0 && firstItemMark}
          </span>
        </li>
      ))}
    </ul>
  );
}

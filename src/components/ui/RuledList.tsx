// src/components/ui/RuledList.tsx
export function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <li key={index} className="group flex items-center gap-4 border-b border-accent-soft py-4 lg:py-5">
          <span aria-hidden="true" className="size-2 shrink-0 rotate-45 border border-accent transition duration-500 group-hover:rotate-[225deg] group-hover:bg-accent motion-reduce:transform-none" />
          <span className="min-w-0 font-serif text-xl leading-7 font-semibold break-words text-ink-dark">{item}</span>
        </li>
      ))}
    </ul>
  );
}

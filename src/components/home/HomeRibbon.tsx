// src/components/home/HomeRibbon.tsx
export function HomeRibbon({ items }: { items: string[] }) {
  return (
    // The same services are listed below, so this moving strip is decoration only
    <div aria-hidden="true" className="overflow-hidden bg-primary-alt py-5 text-bg">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((item, index) => (
              <li key={index} className="flex items-center gap-8 pr-8 font-serif text-xl font-semibold whitespace-nowrap">
                {item}
                <span className="size-2 rotate-45 bg-accent-soft" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

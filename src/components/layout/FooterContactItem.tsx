// src/components/layout/FooterContactItem.tsx
export function FooterContactItem({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="group flex items-start gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent-deep shadow-sm transition duration-300 group-hover:rotate-12 group-hover:border-primary-alt group-hover:bg-primary-alt group-hover:text-bg motion-reduce:transform-none">
        {icon}
      </span>
      <div className="min-w-0 self-center leading-7">{children}</div>
    </li>
  );
}

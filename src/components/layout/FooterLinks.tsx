// src/components/layout/FooterLinks.tsx
import Link from "next/link";
import { FooterHeading } from "@/components/layout/FooterHeading";
import type { LinkItem } from "@/types/site";

export function FooterLinks({ title, items }: { title: string; items: LinkItem[] }) {
  return (
    <nav aria-label="Footer">
      {title && <FooterHeading>{title}</FooterHeading>}
      <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1 min-[375px]:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            {/* A short line grows in front of the label on hover */}
            <Link
              href={item.href}
              className="group inline-flex items-center py-2 transition-colors duration-300 hover:text-accent-deep"
            >
              <span aria-hidden="true" className="h-0.5 w-0 rounded-full bg-accent transition-all duration-300 group-hover:mr-2 group-hover:w-5 group-focus-visible:mr-2 group-focus-visible:w-5 motion-reduce:transition-none" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// src/components/layout/MobileMenuPanel.tsx
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { LinkItem } from "@/types/site";

interface MobileMenuPanelProps {
  open: boolean;
  items: LinkItem[];
  externalLink: LinkItem;
  onNavigate: () => void;
}

const LINK_CLASS =
  "group flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-base font-semibold transition-all duration-300 hover:bg-tint hover:pl-6 motion-reduce:transition-none";
const ARROW_CLASS = "opacity-0 transition duration-300 group-hover:opacity-100";

export function MobileMenuPanel({ open, items, externalLink, onNavigate }: MobileMenuPanelProps) {
  const pathname = usePathname();

  return (
    // Grid rows let the height animate without measuring it
    <div
      id="mobile-menu"
      inert={!open}
      className={`absolute inset-x-0 top-full grid bg-bg transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        open ? "grid-rows-[1fr] opacity-100 shadow-xl" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <nav aria-label="Main" className="min-h-0 overflow-hidden">
        <ul className="max-h-[70vh] space-y-1 overflow-y-auto border-t border-border p-3">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`${LINK_CLASS} ${pathname === item.href ? "bg-tint text-primary-deep" : ""}`}
              >
                {item.label}
                <ArrowIcon className={ARROW_CLASS} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

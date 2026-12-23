// src/components/ui/Pagination.tsx
import Link from "next/link";
import { ChevronIcon } from "@/components/ui/ChevronIcon";
import { getPaginationItems } from "@/lib/paginationItems";

type PaginationProps = { current: number; total: number; basePath: string };

const BOX = "flex size-11 items-center justify-center rounded-full border text-sm font-semibold transition-colors";
const IDLE = "border-border bg-white text-ink hover:border-primary hover:text-primary";

function pageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}/page/${page}`;
}

export function Pagination({ current, total, basePath }: PaginationProps) {
  if (total <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2 lg:mt-16">
      {current > 1 && (
        <Link href={pageHref(basePath, current - 1)} aria-label="Previous page" className={`${BOX} ${IDLE}`}>
          <ChevronIcon className="rotate-180" />
        </Link>
      )}
      {getPaginationItems(current, total).map((item, index) =>
        item === null ? (
          <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-muted">…</span>
        ) : item === current ? (
          <span key={item} aria-current="page" className={`${BOX} border-primary bg-primary text-white`}>{item}</span>
        ) : (
          <Link key={item} href={pageHref(basePath, item)} aria-label={`Page ${item}`} className={`${BOX} ${IDLE}`}>{item}</Link>
        ),
      )}
      {current < total && (
        <Link href={pageHref(basePath, current + 1)} aria-label="Next page" className={`${BOX} ${IDLE}`}>
          <ChevronIcon />
        </Link>
      )}
    </nav>
  );
}

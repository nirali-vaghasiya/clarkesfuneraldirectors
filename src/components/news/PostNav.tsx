// src/components/news/PostNav.tsx
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import type { PostSummary } from "@/types/news";

const CARD = "group flex min-h-16 min-w-0 items-center gap-4 rounded-2xl border border-border bg-bg p-4 transition-colors hover:border-accent-soft hover:bg-tint";
const TITLE = "min-w-0 font-serif text-xl leading-snug break-words text-ink-dark";

export function PostNav({ older, newer }: { older?: PostSummary; newer?: PostSummary }) {
  if (!older && !newer) return null;

  return (
    <nav aria-label="More entries" className="mt-6 grid gap-4 sm:grid-cols-2">
      {older && (
        <Link href={`/${older.slug}`} className={CARD}>
          <ArrowIcon className="rotate-180 text-accent-deep" />
          <span className={TITLE}>
            <span className="sr-only">Previous: </span>
            {older.title}
          </span>
        </Link>
      )}
      {newer && (
        <Link href={`/${newer.slug}`} className={`${CARD} justify-between text-right sm:col-start-2`}>
          <span className={`${TITLE} flex-1`}>
            <span className="sr-only">Next: </span>
            {newer.title}
          </span>
          <ArrowIcon className="text-accent-deep" />
        </Link>
      )}
    </nav>
  );
}

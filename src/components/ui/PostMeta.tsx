// src/components/ui/PostMeta.tsx
import { formatDate } from "@/lib/format-date";
import type { Post } from "@/types/news";

export function PostMeta({ post, className = "" }: { post: Post; className?: string }) {
  const { date, categories, author } = post;

  return (
    <p className={`text-sm leading-6 break-words text-muted ${className}`}>
      <time dateTime={date}>{formatDate(date)}</time>
      {categories.length > 0 && ` / in ${categories.join(", ")}`}
      {author && ` / by ${author}`}
    </p>
  );
}

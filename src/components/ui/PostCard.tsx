// src/components/ui/PostCard.tsx
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { PostMedia } from "@/components/ui/PostMedia";
import { PostMeta } from "@/components/ui/PostMeta";
import { H3 } from "@/lib/typography";
import type { Post } from "@/types/news";

export function PostCard({ post }: { post: Post }) {
  const href = `/${post.slug}`;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-bg shadow-md transition duration-300 hover:border-accent-soft hover:shadow-xl">
      <PostMedia title={post.title} image={post.image} videoSrc={post.videoSrc} isAudio={post.isAudio} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />

      <div className="flex flex-1 flex-col gap-4 p-4 min-[375px]:p-6">
        {post.audioSrc && <AudioPlayer src={post.audioSrc} title={post.title} />}
        <h2 className={`${H3} text-ink-dark`}>
          <Link href={href} className="transition-colors hover:text-accent-deep">
            {post.title}
          </Link>
        </h2>
        <PostMeta post={post} />
        <p className="line-clamp-4 text-base leading-8 break-words text-muted">{post.excerpt}</p>
        <Link href={href} className="mt-auto flex min-h-11 items-center justify-between gap-4 border-t border-border pt-3 text-xs font-semibold tracking-widest text-accent-deep uppercase">
          Read more<span className="sr-only">: {post.title}</span>
          <ArrowIcon className="transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transform-none" />
        </Link>
      </div>
    </article>
  );
}

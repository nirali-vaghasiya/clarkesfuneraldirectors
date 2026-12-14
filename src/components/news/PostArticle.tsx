// src/components/news/PostArticle.tsx
import { ShareLinks } from "@/components/news/ShareLinks";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { PostMedia } from "@/components/ui/PostMedia";
import { PostMeta } from "@/components/ui/PostMeta";
import { RichText } from "@/components/ui/RichText";
import type { Post } from "@/types/news";

export function PostArticle({ post, shareUrl }: { post: Post; shareUrl: string }) {
  const { title, image, videoSrc, audioSrc, html, tagNames } = post;

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-bg shadow-md">
      {(image || videoSrc) && <PostMedia title={title} image={image} videoSrc={videoSrc} sizes="(min-width: 896px) 896px, 100vw" eager />}

      <div className="flex flex-col gap-6 p-4 min-[375px]:p-6 lg:p-10">
        {audioSrc && <AudioPlayer src={audioSrc} title={title} />}
        <PostMeta post={post} className="border-b border-border pb-4" />
        <RichText html={html} />
        {tagNames.length > 0 && <p className="text-sm text-muted">Tags: {tagNames.join(", ")}</p>}
        <div className="border-t border-border pt-6">
          <ShareLinks url={shareUrl} title={title} />
        </div>
      </div>
    </article>
  );
}

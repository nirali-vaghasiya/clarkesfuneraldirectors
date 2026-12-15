// app/[slug]/page.tsx
// Single posts live at the root, the same addresses as the live site
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostArticle } from "@/components/news/PostArticle";
import { PostNav } from "@/components/news/PostNav";
import { RelatedPosts } from "@/components/news/RelatedPosts";
import { Container } from "@/components/ui/Container";
import { SubHero } from "@/components/ui/SubHero";
import { getAdjacentPosts, getRelatedPosts } from "@/lib/post-links";
import { SEO_SUFFIX } from "@/lib/queries/news-page";
import { safeLoad } from "@/lib/safe-load";
import { getPostSlugs, getPostView } from "@/lib/queries/posts";

export async function generateStaticParams() {
  // A build must not fail when WordPress is down: pages are then made on the first visit
  try {
    return (await getPostSlugs()).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const view = await safeLoad(() => getPostView(slug), undefined);
  return view ? { title: `${view.post.title}${SEO_SUFFIX}`, description: view.post.excerpt || undefined } : {};
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const view = await safeLoad(() => getPostView(slug), undefined);
  if (view === undefined) return <main />;
  if (view === null) notFound();
  const { post, index, news } = view;

  // Until the new domain is set, share the address that already works
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  const shareUrl = site ? `${site}/${post.slug}` : post.link;

  return (
    <main>
      <SubHero title={post.title} image={news.hero.image} />
      <section className="py-14 lg:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <PostArticle post={post} shareUrl={shareUrl} />
            <PostNav {...getAdjacentPosts(index, post.slug)} />
          </div>
        </Container>
      </section>
      <RelatedPosts posts={getRelatedPosts(index, post.slug, post.tags)} />
    </main>
  );
}

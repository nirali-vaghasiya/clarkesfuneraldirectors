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
import { getNewsPage, SEO_SUFFIX } from "@/lib/queries/news-page";
import { getPostBySlug, getPostIndex } from "@/lib/queries/posts";

export async function generateStaticParams() {
  const posts = await getPostIndex();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return post ? { title: `${post.title}${SEO_SUFFIX}`, description: post.excerpt || undefined } : {};
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const [post, index, news] = await Promise.all([getPostBySlug(slug), getPostIndex(), getNewsPage()]);
  if (!post) notFound();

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

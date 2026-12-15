// app/(site)/blog/page.tsx
import type { Metadata } from "next";
import { SubHero } from "@/components/ui/SubHero";
import { getBlogContent } from "@/lib/queries/blog";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getBlogContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function BlogPage() {
  const { hero } = await getBlogContent();

  return <main>{hero && <SubHero {...hero} />}</main>;
}

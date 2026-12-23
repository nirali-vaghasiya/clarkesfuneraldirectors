// app/(site)/blog/[[...rest]]/page.tsx
import type { Metadata } from "next";
import { SubHero } from "@/components/ui/SubHero";
import { noPagesInBuild, onlyThisAddress, type RestProps } from "@/lib/first-visit";
import { getBlogContent } from "@/lib/queries/blog";

export const generateStaticParams = noPagesInBuild;

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getBlogContent();
  return seoTitle ? { title: seoTitle } : {};
}

export default async function BlogPage({ params }: RestProps) {
  await onlyThisAddress(params);
  const { hero } = await getBlogContent();

  return <main>{hero && <SubHero {...hero} />}</main>;
}

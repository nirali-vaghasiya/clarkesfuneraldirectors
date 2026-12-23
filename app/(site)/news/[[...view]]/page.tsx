// app/(site)/news/[[...view]]/page.tsx
// /news and /news/page/2, each made on the first visit and then kept
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsListing } from "@/components/news/NewsListing";
import { noPagesInBuild } from "@/lib/first-visit";
import { getNewsListing } from "@/lib/queries/news";

type Props = { params: Promise<{ view?: string[] }> };

export const generateStaticParams = noPagesInBuild;

// Null when the address is not a news page
function pageNumber(view: string[] = []): number | null {
  if (view.length === 0) return 1;
  return view.length === 2 && view[0] === "page" && /^([2-9]|[1-9]\d{1,3})$/.test(view[1]) ? Number(view[1]) : null;
}

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle } = await getNewsListing(1);
  return seoTitle ? { title: seoTitle } : {};
}

export default async function NewsPage({ params }: Props) {
  const current = pageNumber((await params).view);
  if (!current) notFound();

  const listing = await getNewsListing(current);
  if (current > 1 && listing.posts?.length === 0) notFound();
  return <NewsListing listing={listing} current={current} />;
}

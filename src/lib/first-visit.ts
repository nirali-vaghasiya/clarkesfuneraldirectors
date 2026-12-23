// src/lib/first-visit.ts
// Only the home page is made in the build. Next.js always builds a page with a fixed address,
// so the other pages sit in an optional [[...rest]] folder: made on the first visit, then kept.
import { notFound } from "next/navigation";

export type RestProps = { params: Promise<{ rest?: string[] }> };

export const noPagesInBuild = () => [];

// /about is a page, /about/anything is not
export async function onlyThisAddress(params: RestProps["params"]) {
  if ((await params).rest?.length) notFound();
}

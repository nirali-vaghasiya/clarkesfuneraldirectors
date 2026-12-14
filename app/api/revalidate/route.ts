// app/api/revalidate/route.ts
// Clears saved WordPress data, so a change shows at once (all data is kept one week otherwise).
//
// Every URL needs ?secret=<REVALIDATE_SECRET> and ONE of these:
//   &tag=all             -> everything
//   &tag=<page>          -> one page: home, about, our-services, costs, coffin-selection, contact-2,
//                           church-directions, blog, funeral-home, history, service-room, news, events,
//                           or a post slug (the last part of its address)
//   &tag=map | maintenance -> map settings, maintenance switch
//   &event=<slug>        -> one single event page
//
// The old copy keeps showing while the new one loads, so no visitor waits.
// Add &mode=now to clear at once instead.

import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ALL_TAG } from "@/lib/cache";
import { BLOG_TAG, MAINTENANCE_TAG, pageTag } from "@/lib/cacheTags";
import { clearMaintenanceStore } from "@/lib/maintenanceStore";
import { clearDevCache } from "@/lib/wpFetch";

// Only simple names are allowed, so a bad value cannot reach the cache
const SAFE_NAME = /^[a-z0-9][a-z0-9:_.-]{0,100}$/i;

type Target = { tags: string[]; path?: string; layout?: boolean };

// Groups that are not a page address
const GROUP_TAGS = ["map", "maintenance"];

function targetFor(params: URLSearchParams): Target | null {
  const event = params.get("event")?.trim();
  if (event && SAFE_NAME.test(event)) return { tags: [`event:${event}`], path: `/event/${event}` };

  const tag = params.get("tag")?.trim().split("/").filter(Boolean).pop();
  if (!tag || !SAFE_NAME.test(tag)) return null;

  if (tag === "all") return { tags: [ALL_TAG], path: "/", layout: true };
  if (GROUP_TAGS.includes(tag)) return { tags: [tag] };
  if (tag === "home") return { tags: [pageTag("home")], path: "/" };
  // /blog also clears every post list; /events has sub views (month, day), so its whole branch goes
  const tags = tag === BLOG_TAG ? [BLOG_TAG, pageTag(tag)] : [pageTag(tag)];
  return { tags, path: `/${tag}`, layout: tag === "events" };
}

function clearCache(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "REVALIDATE_SECRET is not set in .env." }, { status: 500 });
  }

  const params = new URL(request.url).searchParams;
  if (params.get("secret") !== secret) {
    return NextResponse.json({ error: "Bad secret." }, { status: 401 });
  }

  const target = targetFor(params);
  if (!target) {
    return NextResponse.json({ error: "Choose one: tag=all, tag=<page or post slug>, tag=map, tag=maintenance or event=<slug>." }, { status: 400 });
  }

  // Dev keeps its own copies (see wpFetch.ts)
  clearDevCache(target.tags);
  // The maintenance switch lives in memory (the proxy has no fetch cache)
  if (target.tags.some((tag) => tag === ALL_TAG || tag === MAINTENANCE_TAG)) clearMaintenanceStore();

  // "max" keeps serving the old copy while it refreshes; "now" makes the next visit wait for fresh data
  const profile = params.get("mode") === "now" ? { expire: 0 } : ("max" as const);
  for (const tag of target.tags) revalidateTag(tag, profile);
  // Pages with fixed text have no fetch, so their built page is cleared by path
  if (target.path) revalidatePath(target.path, target.layout ? "layout" : "page");

  return NextResponse.json({ cleared: target.tags, path: target.path ?? null, clearedAt: new Date().toISOString() });
}

// GET so the URL can simply be opened in a browser tab
export async function GET(request: Request) {
  return clearCache(request);
}

export async function POST(request: Request) {
  return clearCache(request);
}

// app/api/revalidate/route.ts
// Clears saved WordPress data, so a change shows at once (all data is kept one week otherwise).
//
// Every URL needs ?secret=<REVALIDATE_SECRET> and ONE of these:
//   &tag=all             -> everything
//   &tag=<page>          -> one page: home, about, our-services, costs, coffin-selection, contact,
//                           church-directions, blog, funeral-home, history, service-room, news, events,
//                           or a post slug (the last part of its address)
//   &tag=layout          -> header and footer (menus, logo, phone, address) on every page
//   &tag=map | maintenance -> map settings, maintenance switch
//   &event=<slug>        -> one single event page
//
// The cache is cleared at once: the next visit waits for fresh data.

import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ALL_TAG, BLOG_TAG, eventTag, HOME_TAG, LAYOUT_TAG, MAINTENANCE_TAG, MAP_TAG, pageTag } from "@/lib/cacheTags";
import { clearMaintenanceStore } from "@/lib/maintenanceStore";
import { clearDevCache } from "@/lib/wpFetch";

// Only simple names are allowed, so a bad value cannot reach the cache
const SAFE_NAME = /^[a-z0-9][a-z0-9:_.-]{0,100}$/i;

type Target = { tags: string[]; path?: string; layout?: boolean };

// Tag names that differ from the page address
const PAGE_PATHS: Record<string, string> = { contact: "/contact-2" };

// Groups that are not a page address
const GROUP_TAGS = [MAP_TAG, MAINTENANCE_TAG];

function targetFor(params: URLSearchParams): Target | null {
  const event = params.get("event")?.trim();
  if (event && SAFE_NAME.test(event)) return { tags: [eventTag(event)], path: `/event/${event}` };

  const tag = params.get("tag")?.trim().split("/").filter(Boolean).pop();
  if (!tag || !SAFE_NAME.test(tag)) return null;

  if (tag === "all") return { tags: [ALL_TAG], path: "/", layout: true };
  if (GROUP_TAGS.includes(tag)) return { tags: [tag] };
  // No path: purging the root layout would also reload every page's own data
  if (tag === LAYOUT_TAG) return { tags: [LAYOUT_TAG] };
  if (tag === "home") return { tags: [HOME_TAG], path: "/" };
  // /blog also clears every post list; /events has sub views (month, day), so its whole branch goes
  const tags = tag === BLOG_TAG ? [BLOG_TAG, pageTag(tag)] : [pageTag(tag)];
  return { tags, path: PAGE_PATHS[tag] ?? `/${tag}`, layout: tag === "events" };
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
    return NextResponse.json({ error: "Choose one: tag=all, tag=<page or post slug>, tag=layout, tag=map, tag=maintenance or event=<slug>." }, { status: 400 });
  }

  // Dev keeps its own copies (see wpFetch.ts)
  clearDevCache(target.tags);
  // The maintenance switch lives in memory (the proxy has no fetch cache)
  if (target.tags.some((tag) => tag === ALL_TAG || tag === MAINTENANCE_TAG)) clearMaintenanceStore();

  // Expire at once, so the change is seen on the very next visit
  for (const tag of target.tags) revalidateTag(tag, { expire: 0 });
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

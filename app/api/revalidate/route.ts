// app/api/revalidate/route.ts
// Clears saved WordPress data, so a change shows at once (data is kept one week otherwise).
//
// WordPress (plugin clarkes-cache-clear-headless): POST with the header "x-revalidate-secret"
//   and the body { "tags": ["news", "blog"] }
//
// By hand, in a browser: ?secret=<REVALIDATE_SECRET> and ONE of these:
//   &tag=all             -> everything
//   &tag=<page>          -> one page: home, about, our-services, costs, coffin-selection, contact,
//                           church-directions, blog, funeral-home, history, service-room, news, events,
//                           or a post slug (the last part of its address)
//   &tag=layout          -> header and footer (menus, logo, phone, address) on every page
//   &tag=map | maintenance -> map settings, maintenance switch
//   &tag=events-day      -> events pages, because the date changed
//   &event=<slug>        -> one single event page
//
// The cache is cleared at once: the next visit waits for fresh data.

import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { eventTarget, type RevalidateTarget, tagTarget } from "@/lib/revalidate-targets";
import { clearDevCache } from "@/lib/wpFetch";

const MAX_TAGS = 50;

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

function secretError(given: string | null) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return fail("REVALIDATE_SECRET is not set in .env.", 500);
  const [a, b] = [Buffer.from(given ?? ""), Buffer.from(secret)];
  return a.length === b.length && timingSafeEqual(a, b) ? null : fail("Bad secret.", 401);
}

function clear(targets: RevalidateTarget[]) {
  const tags = [...new Set(targets.flatMap((target) => target.tags))];
  // Dev keeps its own copies (see wpFetch.ts)
  clearDevCache(tags);
  // Expire at once, so the change is seen on the very next visit
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  for (const { path, layout } of targets) if (path) revalidatePath(path, layout ? "layout" : "page");

  return NextResponse.json({ cleared: tags, clearedAt: new Date().toISOString() });
}

// GET so the URL can simply be opened in a browser tab
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const denied = secretError(params.get("secret"));
  if (denied) return denied;

  const event = params.get("event");
  const target = event ? eventTarget(event) : tagTarget(params.get("tag") ?? "");
  if (!target) {
    return fail("Choose one: tag=all, tag=<page or post slug>, tag=layout, tag=map, tag=maintenance, tag=events-day or event=<slug>.", 400);
  }
  return clear([target]);
}

export async function POST(request: Request) {
  const denied = secretError(request.headers.get("x-revalidate-secret"));
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as { tags?: unknown } | null;
  const names = Array.isArray(body?.tags) ? body.tags.filter((tag): tag is string => typeof tag === "string") : [];
  const targets = names.slice(0, MAX_TAGS).map(tagTarget).filter((target) => target !== null);
  return targets.length ? clear(targets) : fail('Send a body like { "tags": ["news"] }.', 400);
}

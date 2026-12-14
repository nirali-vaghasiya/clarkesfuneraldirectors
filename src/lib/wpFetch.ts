// src/lib/wpFetch.ts
// The one fetch used for WordPress data. Production uses the Next.js fetch cache (1 week + tags).
// `next dev` skips that cache on every hard reload (Cache-Control: no-cache), so in dev we keep our own copy.
import { wpCache } from "@/lib/cache";

const TIMEOUT_MS = 5000;

type Entry = { body: string; status: number; headers: [string, string][]; tags: string[] };
type DevStore = Map<string, Entry>;

const globalStore = globalThis as typeof globalThis & { __wpDevCache?: DevStore };
const devStore: DevStore = (globalStore.__wpDevCache ??= new Map());

function fromEntry(entry: Entry) {
  return new Response(entry.body, { status: entry.status, headers: entry.headers });
}

export async function wpFetchCached(url: string, tags: string[] = []): Promise<Response> {
  if (process.env.NODE_ENV !== "development") {
    return fetch(url, { next: wpCache(tags), signal: AbortSignal.timeout(TIMEOUT_MS) });
  }

  const saved = devStore.get(url);
  if (saved) return fromEntry(saved);

  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) return res;
  const entry: Entry = {
    body: await res.text(),
    status: res.status,
    headers: [["x-wp-totalpages", res.headers.get("x-wp-totalpages") ?? "1"], ["content-type", "application/json"]],
    tags: wpCache(tags).tags,
  };
  devStore.set(url, entry);
  return fromEntry(entry);
}

// Called by /api/revalidate: drops the dev copies that carry one of these tags
export function clearDevCache(tags: string[]) {
  for (const [url, entry] of devStore) {
    if (entry.tags.some((tag) => tags.includes(tag))) devStore.delete(url);
  }
}

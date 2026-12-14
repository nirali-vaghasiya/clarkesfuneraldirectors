// src/lib/wp-client.ts
// The one place that talks to WordPress REST (WPGraphQL is not installed).
import { wpFetchCached } from "@/lib/wpFetch";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL;

type Params = Record<string, string | number | undefined>;

export async function wpGet<T>(
  path: string,
  params: Params = {},
  tags: string[] = [],
  noStore = false,
): Promise<T | null> {
  if (!WP_URL) throw new Error("NEXT_PUBLIC_WP_URL is not set");

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();
  const url = `${WP_URL}/wp-json/clarkes/v1/${path}${qs ? `?${qs}` : ""}`;

  // A stuck backend must not hold the page: give up after 5 seconds
  const res = noStore
    ? await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) })
    : await wpFetchCached(url, tags);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`WordPress request failed (${res.status}): ${path}`);
  return (await res.json()) as T;
}

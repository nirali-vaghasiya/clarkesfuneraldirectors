// src/lib/wp-client.ts
// The one place that talks to the clarkes/v1 REST routes.
import { ONE_WEEK } from "@/lib/cache";
import { wpFetchCached } from "@/lib/wpFetch";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL;

type Params = Record<string, string | number | undefined>;

export async function wpGet<T>(
  path: string,
  params: Params = {},
  tags: string[] = [],
  revalidate = ONE_WEEK,
): Promise<T | null> {
  if (!WP_URL) throw new Error("NEXT_PUBLIC_WP_URL is not set");

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") query.set(key, String(value));
  }
  const qs = query.toString();
  const url = `${WP_URL}/wp-json/clarkes/v1/${path}${qs ? `?${qs}` : ""}`;

  const res = await wpFetchCached(url, tags, undefined, revalidate);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`WordPress request failed (${res.status}): ${path}`);
  return (await res.json()) as T;
}

// src/lib/wp-rest-client.ts
// The one place that calls the default WordPress REST API
import { wpFetchCached } from "@/lib/wpFetch";

const WP_URL = process.env.NEXT_PUBLIC_WP_URL ?? "https://clarkesfuneraldirectors.getkgkrunch.com";

export async function wpFetch<T>(path: string, params: Record<string, string>, tags: string[] = []): Promise<T> {
  const url = `${WP_URL}/wp-json/wp/v2/${path}?${new URLSearchParams(params)}`;
  const response = await wpFetchCached(url, tags);
  if (!response.ok) throw new Error(`WordPress request failed (${response.status}): ${path}`);
  return (await response.json()) as T;
}

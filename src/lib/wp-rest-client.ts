// src/lib/wp-rest-client.ts
// The one place that calls the default WordPress REST API
const WP_URL = process.env.NEXT_PUBLIC_WP_URL ?? "https://clarkesfuneraldirectors.getkgkrunch.com";

// Page content is cached for 1 hour
const REVALIDATE_SECONDS = 60 * 60;

export async function wpFetch<T>(path: string, params: Record<string, string>): Promise<T> {
  const url = `${WP_URL}/wp-json/wp/v2/${path}?${new URLSearchParams(params)}`;
  const response = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!response.ok) throw new Error(`WordPress request failed (${response.status}): ${path}`);
  return (await response.json()) as T;
}

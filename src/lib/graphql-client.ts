// src/lib/graphql-client.ts
// The one place that talks to WPGraphQL. Answers are kept one week, cleared by tag.
import { wpFetchCached } from "@/lib/wpFetch";

export async function wpQuery<T>(query: string, tags: string[] = []): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL;
  if (!endpoint) throw new Error("NEXT_PUBLIC_WP_GRAPHQL_URL is not set");

  // GET gives each query its own address, so it can be cached like other requests
  const url = `${endpoint}?${new URLSearchParams({ query: query.replace(/\s+/g, " ").trim() })}`;
  const res = await wpFetchCached(url, tags);
  if (!res.ok) throw new Error(`WPGraphQL request failed (${res.status})`);

  const body = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (body.errors?.length || !body.data) {
    throw new Error(`WPGraphQL: ${body.errors?.[0]?.message ?? "empty answer"}`);
  }
  return body.data;
}

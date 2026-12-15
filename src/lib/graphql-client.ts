// src/lib/graphql-client.ts
// The one place that talks to WPGraphQL. Good answers are kept one week, cleared by tag.
import { unstable_cache } from "next/cache";
import { wpCache } from "@/lib/cache";
import { TIMEOUT_MS, wpFetchCached } from "@/lib/wpFetch";

type GraphqlBody<T> = { data?: T; errors?: { message: string }[] };

// Throws on any error, so a bad answer is never cached
async function readAnswer<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`WPGraphQL request failed (${res.status})`);

  const body = (await res.json()) as GraphqlBody<T>;
  if (body.errors?.length || !body.data) {
    throw new Error(`WPGraphQL: ${body.errors?.[0]?.message ?? "empty answer"}`);
  }
  return body.data;
}

// WPGraphQL sends its errors with status 200, so the status alone is not enough
function isGoodAnswer(text: string) {
  try {
    const body = JSON.parse(text) as GraphqlBody<unknown>;
    return !body.errors?.length && Boolean(body.data);
  } catch {
    return false;
  }
}

export async function wpQuery<T>(query: string, tags: string[] = []): Promise<T> {
  const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL;
  if (!endpoint) throw new Error("NEXT_PUBLIC_WP_GRAPHQL_URL is not set");

  const url = `${endpoint}?${new URLSearchParams({ query: query.replace(/\s+/g, " ").trim() })}`;
  if (process.env.NODE_ENV === "development") {
    return readAnswer<T>(await wpFetchCached(url, tags, isGoodAnswer));
  }

  // The fetch cache would keep any status 200 answer, so the checked result is cached instead
  const load = unstable_cache(
    async () => readAnswer<T>(await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) })),
    ["wpgraphql", url],
    wpCache(tags),
  );
  return load();
}

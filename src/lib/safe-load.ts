// src/lib/safe-load.ts
import { unstable_cache } from "next/cache";

const RETRY_SECONDS = 60;

// A page takes the shortest cache time used in it, so a page with a failed part is remade after a minute
const retrySoon = unstable_cache(async () => true, ["wordpress-retry"], { revalidate: RETRY_SECONDS });

// A failed WordPress request gives a fallback, so the page shows without that part instead of an error
export async function safeLoad<T, F>(load: () => Promise<T>, fallback: F): Promise<T | F> {
  try {
    return await load();
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    await retrySoon();
    return fallback;
  }
}

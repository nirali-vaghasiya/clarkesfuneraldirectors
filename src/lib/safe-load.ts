// src/lib/safe-load.ts
// A failed WordPress request gives a fallback, so the page shows without that part instead of an error
export async function safeLoad<T, F>(load: () => Promise<T>, fallback: F): Promise<T | F> {
  try {
    return await load();
  } catch (error) {
    console.warn(error instanceof Error ? error.message : error);
    return fallback;
  }
}

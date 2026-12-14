// src/lib/maintenanceStore.ts
// The proxy cannot use the fetch cache, so the maintenance switch is kept in memory instead.
// It lives on globalThis because the proxy and /api/revalidate are separate bundles in one process.
import { ONE_WEEK } from "@/lib/cache";
import type { MaintenanceSettings } from "@/types/maintenance";

type Store = { value: MaintenanceSettings | null; savedAt: number; failedAt: number };

const globalStore = globalThis as typeof globalThis & { __maintenanceStore?: Store };
const store: Store = (globalStore.__maintenanceStore ??= { value: null, savedAt: 0, failedAt: 0 });

export function readSaved(): MaintenanceSettings | null {
  return Date.now() - store.savedAt < ONE_WEEK * 1000 ? store.value : null;
}

export function saveValue(value: MaintenanceSettings | null) {
  store.value = value;
  store.savedAt = Date.now();
  store.failedAt = 0;
}

export function saveFailure() {
  store.failedAt = Date.now();
}

export function isPaused(pauseMs: number) {
  return Date.now() - store.failedAt < pauseMs;
}

// Called by /api/revalidate: the next request asks WordPress again
export function clearMaintenanceStore() {
  store.value = null;
  store.savedAt = 0;
  store.failedAt = 0;
}

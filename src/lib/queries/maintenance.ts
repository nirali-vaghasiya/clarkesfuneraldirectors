// src/lib/queries/maintenance.ts
import { MAINTENANCE_TAG } from "@/lib/cacheTags";
import { isPaused, readSaved, saveFailure, saveValue } from "@/lib/maintenanceStore";
import { wpGet } from "@/lib/wp-client";
import type { MaintenanceSettings } from "@/types/maintenance";

const FAILURE_PAUSE_MS = 5 * 60 * 1000;

// Returns null when WordPress or the route is unavailable: the site then stays open.
// The answer is kept one week in memory and only changes after /api/revalidate?tag=maintenance
// (or tag=all). Failures are not kept: we just skip WordPress for 5 minutes.
export async function getMaintenanceSettings(): Promise<MaintenanceSettings | null> {
  const saved = readSaved();
  if (saved) return saved;
  if (isPaused(FAILURE_PAUSE_MS)) return null;
  try {
    // noStore: the fetch cache must not hold an old copy after the memory is cleared
    const value = await wpGet<MaintenanceSettings>("maintenance-settings", {}, [MAINTENANCE_TAG], true);
    saveValue(value);
    return value;
  } catch {
    saveFailure();
    return null;
  }
}

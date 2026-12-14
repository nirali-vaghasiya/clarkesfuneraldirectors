// src/lib/queries/maintenance.ts
import { wpGet } from "@/lib/wp-client";
import type { MaintenanceSettings } from "@/types/maintenance";

// Memory cache only (no fetch cache): an on/off switch shows within a minute
const TTL_SECONDS = 60;

let cached: { at: number; value: MaintenanceSettings | null } | null = null;

// Returns null when WordPress or the route is unavailable: the site then stays open
export async function getMaintenanceSettings(): Promise<MaintenanceSettings | null> {
  if (cached && Date.now() - cached.at < TTL_SECONDS * 1000) return cached.value;

  let value: MaintenanceSettings | null = null;
  try {
    value = await wpGet<MaintenanceSettings>("maintenance-settings", {}, 0);
  } catch {
    // Keep the last known settings if WordPress has a short outage
    value = cached?.value ?? null;
  }

  cached = { at: Date.now(), value };
  return value;
}

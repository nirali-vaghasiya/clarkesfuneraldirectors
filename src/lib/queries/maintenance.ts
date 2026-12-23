// src/lib/queries/maintenance.ts
import { cache } from "react";
import { MAINTENANCE_TAG } from "@/lib/cacheTags";
import { safeLoad } from "@/lib/safe-load";
import { wpGet } from "@/lib/wp-client";
import type { MaintenanceSettings } from "@/types/maintenance";

// One shared answer for all pages, cleared with /api/revalidate?tag=maintenance.
// Null when WordPress or the plugin is unavailable: the site then stays open.
export const getMaintenanceSettings = cache(() =>
  safeLoad(() => wpGet<MaintenanceSettings>("maintenance-settings", {}, [MAINTENANCE_TAG]), null),
);

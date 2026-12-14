// src/lib/maintenance-access.ts
// Same access rules as the Maintenance plugin, as pure functions.
import type { MaintenanceSettings, MaintenanceVisit } from "@/types/maintenance";

export const BYPASS_COOKIE = "skip_maintenance_mode";
export const MAINTENANCE_PATH = "/maintenance";

// Search engine bots, copied from the Maintenance plugin
const CRAWLER_PATTERN =
  /(AbachoBOT|Acoon|AcoiRobot|adidxbot|Altavista|Scooter|ASPSeek|Atomz|bingbot|BingPreview|CrocCrawler|Dumbot|eStyle|FAST-WebCrawler|GeonaBot|Gigabot|Googlebot|IDBot|Lycos|msnbot|MSRBOT|Rambler|Scrubby|Yahoo)/i;

// Lower case with one leading and one trailing slash, like the plugin
export function normalizePath(path: string): string {
  const clean = path.split("?")[0].toLowerCase();
  const withLead = clean.startsWith("/") ? clean : `/${clean}`;
  return /\.\w+$/.test(withLead) || withLead.endsWith("/") ? withLead : `${withLead}/`;
}

function isListed(settings: MaintenanceSettings, pathname: string): boolean {
  const path = normalizePath(pathname);
  return settings.urls.some((url) => normalizePath(url) === path);
}

// True when this visitor must see the maintenance page
export function shouldShowMaintenance(
  settings: MaintenanceSettings | null,
  visit: MaintenanceVisit,
): boolean {
  if (!settings || !settings.enabled) return false;
  if (visit.hasBypassCookie) return false;
  if (settings.allow_search_engines && CRAWLER_PATTERN.test(visit.userAgent)) return false;
  if (visit.ip && settings.ip_whitelist.includes(visit.ip)) return false;

  // Whitelist: listed pages stay open. Blacklist: only listed pages are closed.
  if (settings.url_mode === "whitelist" && isListed(settings, visit.pathname)) return false;
  if (settings.url_mode === "blacklist" && !isListed(settings, visit.pathname)) return false;

  return true;
}

// src/lib/queries/map.ts
import { CONTACT_TAG, MAP_TAG } from "@/lib/cacheTags";
import { safeLoad } from "@/lib/safe-load";
import { wpGet } from "@/lib/wp-client";
import type { MapSettings } from "@/types/map";

// Plugin defaults, used only until the headless plugin route is live
export const FALLBACK_SETTINGS: MapSettings = {
  lat: 44.67,
  lng: -63.61,
  zoom: 12,
  min_zoom: 0,
  max_zoom: 19,
  height: "250",
  zoom_control: false,
  scroll_wheel_zoom: false,
  double_click_zoom: false,
  show_scale: false,
  tile_url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  tile_subdomains: "",
  tile_size: 0,
  tile_id: "",
  tile_access_token: "",
  tile_zoom_offset: 0,
  tile_no_wrap: false,
  detect_retina: false,
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
};

// The JSON that the plugin adds to WPGraphQL as headlessMapSettings
export function parseMapSettings(json: string | null | undefined): MapSettings {
  return json ? (JSON.parse(json) as MapSettings) : FALLBACK_SETTINGS;
}

// Only for the Contact page, when the plugin field is missing from WPGraphQL
export async function getMapSettings(): Promise<MapSettings> {
  const settings = await safeLoad(() => wpGet<MapSettings>("map-settings", {}, [MAP_TAG, CONTACT_TAG]), null);
  return settings ?? FALLBACK_SETTINGS;
}

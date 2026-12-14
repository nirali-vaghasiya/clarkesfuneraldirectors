// src/lib/queries/map.ts
import { CHURCH_DIRECTIONS_TAG, CONTACT_TAG, MAP_TAG } from "@/lib/cacheTags";
import { wpGet } from "@/lib/wp-client";
import type { MapSettings } from "@/types/map";

// Plugin defaults, used only until the headless plugin route is live
const FALLBACK_SETTINGS: MapSettings = {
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

// Map settings are used by the contact and church directions pages
export async function getMapSettings(): Promise<MapSettings> {
  try {
    const settings = await wpGet<MapSettings>("map-settings", {}, [
      MAP_TAG,
      CONTACT_TAG,
      CHURCH_DIRECTIONS_TAG,
    ]);
    return settings ?? FALLBACK_SETTINGS;
  } catch {
    return FALLBACK_SETTINGS;
  }
}

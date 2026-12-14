// src/types/map.ts
// Mirrors the Leaflet Map plugin settings, as sent by clarkes/v1/map-settings
export interface MapSettings {
  lat: number;
  lng: number;
  zoom: number;
  min_zoom: number;
  max_zoom: number;
  height: string;
  zoom_control: boolean;
  scroll_wheel_zoom: boolean;
  double_click_zoom: boolean;
  show_scale: boolean;
  tile_url: string;
  tile_subdomains: string;
  tile_size: number;
  tile_id: string;
  tile_access_token: string;
  tile_zoom_offset: number;
  tile_no_wrap: boolean;
  detect_retina: boolean;
  attribution: string;
}

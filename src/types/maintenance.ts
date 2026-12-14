// src/types/maintenance.ts
// Mirrors clarkes/v1/maintenance-settings (the Maintenance plugin settings)
export type MaintenanceStyle = Record<string, string>;

export interface MaintenanceLogo {
  id: string;
  type: "logo";
  box: MaintenanceStyle;
  src: string;
  title: string;
  width: string | null;
  height: string | null;
}

export interface MaintenanceText {
  id: string;
  type: "header" | "content" | "footer";
  box: MaintenanceStyle;
  html: string;
  font: string;
  style: MaintenanceStyle;
}

export type MaintenanceModule = MaintenanceLogo | MaintenanceText;

export interface MaintenanceTheme {
  background_color: string | null;
  background_image: string;
  background_size: string;
  background_position: string;
  background_blur: number;
  font_color: string | null;
  link_color: string | null;
  font: string;
  content_overlay: boolean;
  overlay_color: string | null;
  overlay_shadow: string | null;
  content_width: number;
  content_position: "left" | "right" | "center" | "middle" | "bottom";
  modules_spacing: number;
  modules: MaintenanceModule[];
}

export interface MaintenanceSettings {
  enabled: boolean;
  block_search_engines: boolean;
  allow_search_engines: boolean;
  title: string;
  description: string;
  ip_whitelist: string[];
  direct_access_key: string;
  url_mode: "" | "whitelist" | "blacklist";
  urls: string[];
  theme: MaintenanceTheme;
}

// What the proxy knows about one visit
export interface MaintenanceVisit {
  pathname: string;
  ip: string;
  userAgent: string;
  hasBypassCookie: boolean;
}

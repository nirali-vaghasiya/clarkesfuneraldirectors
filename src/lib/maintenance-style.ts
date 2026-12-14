// src/lib/maintenance-style.ts
import type { CSSProperties } from "react";
import type { MaintenanceStyle, MaintenanceTheme } from "@/types/maintenance";

// Fonts the site already loads; any other name falls back to the system font
const LOADED_FONTS: Record<string, string> = {
  "Open Sans": "var(--font-open-sans)",
  "Cormorant Garamond": "var(--font-heading)",
};

export function fontFamily(name: string): string | undefined {
  if (!name) return undefined;
  return LOADED_FONTS[name] ?? `"${name.replace(/["\\]/g, "")}", var(--font-open-sans), sans-serif`;
}

// Values from WordPress are plain strings already checked by the plugin route
export function asStyle(style: MaintenanceStyle): CSSProperties {
  return style as CSSProperties;
}

export function pageStyle(theme: MaintenanceTheme): CSSProperties {
  return {
    backgroundColor: theme.background_color ?? undefined,
    color: theme.font_color ?? undefined,
    fontFamily: fontFamily(theme.font),
    ["--maintenance-link" as string]: theme.link_color ?? "inherit",
  };
}

export function backgroundStyle(theme: MaintenanceTheme): CSSProperties {
  return {
    backgroundImage: theme.background_image ? `url("${theme.background_image}")` : undefined,
    backgroundSize: theme.background_size,
    backgroundPosition: theme.background_position,
    filter: theme.background_blur > 0 ? `blur(${theme.background_blur}px)` : undefined,
  };
}

// src/components/map/LeafletMap.tsx
"use client";

import { useEffect, useRef } from "react";
import type { TileLayerOptions } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { MapSettings } from "@/types/map";

interface LeafletMapProps {
  settings: MapSettings;
  // Optional: a map can show its own place instead of the plugin default
  latitude?: number;
  longitude?: number;
  // Like the shortcode zoom: overrides the plugin default for this map
  zoom?: number;
  // Read out by screen readers
  title: string;
  className?: string;
}

// Pin in the site green, with a white dot
const PIN_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="33" viewBox="0 0 36 46" aria-hidden="true">' +
  '<path d="M18 1C9 1 2 8 2 17c0 12 16 28 16 28s16-16 16-28C34 8 27 1 18 1z" style="fill:var(--color-primary);stroke:#fff;stroke-width:2"/>' +
  '<circle cx="18" cy="17" r="6" fill="#fff"/></svg>';

// "abc" or "a,b,c" in the plugin; Leaflet wants a string or a list
function parseSubdomains(value: string): string | string[] | undefined {
  if (!value) return undefined;
  return value.includes(",") ? value.split(",").map((part) => part.trim()) : value;
}

export default function LeafletMap({ settings, latitude, longitude, title, className = "", zoom }: LeafletMapProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let cancelled = false;
    let map: import("leaflet").Map | undefined;

    // Leaflet touches `window`, so it loads in the browser only
    const start = () => import("leaflet").then((L) => {
      if (cancelled) return;
      map = L.map(element, {
        zoomControl: settings.zoom_control,
        scrollWheelZoom: settings.scroll_wheel_zoom,
        doubleClickZoom: settings.double_click_zoom,
        minZoom: settings.min_zoom,
        maxZoom: settings.max_zoom,
      }).setView([latitude ?? settings.lat, longitude ?? settings.lng], zoom ?? settings.zoom);

      // Leaflet treats an explicit undefined as a value, so only set what the plugin has
      const tileOptions: TileLayerOptions & Record<string, unknown> = {
        attribution: settings.attribution,
        noWrap: settings.tile_no_wrap,
        detectRetina: settings.detect_retina,
        minZoom: settings.min_zoom,
        maxZoom: settings.max_zoom,
      };
      const subdomains = parseSubdomains(settings.tile_subdomains);
      if (subdomains) tileOptions.subdomains = subdomains;
      if (settings.tile_size > 0) tileOptions.tileSize = settings.tile_size;
      if (settings.tile_id) tileOptions.id = settings.tile_id;
      // Not in the Leaflet typings, but tile URLs can use {accessToken}
      if (settings.tile_access_token) tileOptions.accessToken = settings.tile_access_token;
      if (settings.tile_zoom_offset) tileOptions.zoomOffset = settings.tile_zoom_offset;

      L.tileLayer(settings.tile_url, tileOptions).addTo(map);

      // A drawn pin: Leaflet's default icon images do not load through the bundler
      const pin = L.divIcon({
        className: "",
        html: PIN_SVG,
        iconSize: [26, 33],
        iconAnchor: [13, 33],
      });
      L.marker([latitude ?? settings.lat, longitude ?? settings.lng], { icon: pin, keyboard: false }).addTo(map);

      if (settings.show_scale) L.control.scale().addTo(map);
    });

    // Pages with many maps only start the ones that are near the screen
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0]?.isIntersecting) return;
      observer.disconnect();
      start();
    }, { rootMargin: "200px" });
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      map?.remove();
    };
  }, [settings, latitude, longitude, zoom]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={title}
      className={`z-0 block w-full bg-bg-alt ${className}`}
      style={className ? undefined : { height: `${parseInt(settings.height, 10) || 250}px` }}
    />
  );
}

// src/lib/map-href.ts
// The old Google "My Maps" links on the live site no longer open, so link by coordinates
export function mapHref({ latitude, longitude }: { latitude: number; longitude: number }) {
  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
}

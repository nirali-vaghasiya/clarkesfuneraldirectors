// src/components/ui/MapEmbed.tsx
interface MapEmbedProps {
  latitude: number;
  longitude: number;
  // Read out by screen readers
  title: string;
  className?: string;
  // Pin on the exact spot
  marker?: boolean;
}

// Half the width and height of the visible area, in degrees (street level)
const LNG_SPAN = 0.008;
const LAT_SPAN = 0.004;

export function MapEmbed({ latitude, longitude, title, className = "", marker = false }: MapEmbedProps) {
  const bbox = [longitude - LNG_SPAN, latitude - LAT_SPAN, longitude + LNG_SPAN, latitude + LAT_SPAN].join(",");

  const pin = marker ? `&marker=${latitude},${longitude}` : "";

  return (
    <iframe
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${pin}`}
      title={title}
      loading="lazy"
      className={`block w-full border-0 bg-bg-alt ${className}`}
    />
  );
}

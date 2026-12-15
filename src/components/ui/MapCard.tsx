// src/components/ui/MapCard.tsx
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import LeafletMap from "@/components/map/LeafletMap";
import { PinIcon } from "@/components/ui/PinIcon";
import { mapHref } from "@/lib/map-href";
import { H3 } from "@/lib/typography";
import type { MapSettings } from "@/types/map";

interface MapCardProps {
  name: string;
  address?: string;
  latitude: number;
  longitude: number;
  linkLabel: string;
  mapSettings: MapSettings;
}

export function MapCard({ name, address, latitude, longitude, linkLabel, mapSettings }: MapCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-bg shadow-sm transition duration-300 hover:border-accent-soft hover:shadow-lg">
      {/* Touch screens: the map ignores the finger so the page keeps scrolling */}
      <LeafletMap settings={mapSettings} latitude={latitude} longitude={longitude} zoom={16} title={name} className="h-52 pointer-coarse:pointer-events-none sm:h-60" />
      <div className="flex flex-1 flex-col items-center px-4 py-6 text-center sm:px-6">
        <span className="flex size-11 items-center justify-center rounded-full bg-tint text-accent-deep">
          <PinIcon />
        </span>
        <h2 className={`mt-3 max-w-full ${H3} text-ink-dark`}>{name}</h2>
        {address && <p className="mt-2 text-sm leading-6 text-muted">{address}</p>}
        {linkLabel && (
          <div className="mt-auto pt-4">
            <a href={mapHref({ latitude, longitude })} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 text-xs font-semibold tracking-widest text-accent-deep uppercase underline-offset-4 hover:underline">
              {linkLabel}
              <ArrowIcon className="transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transform-none" />
              <span className="sr-only">: {name} (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

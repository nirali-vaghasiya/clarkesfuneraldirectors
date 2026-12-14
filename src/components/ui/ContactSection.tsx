// src/components/ui/ContactSection.tsx
import { Container } from "@/components/ui/Container";
import { InfoBlock } from "@/components/ui/InfoBlock";
import LeafletMap from "@/components/map/LeafletMap";
import { MovingBackground } from "@/components/ui/MovingBackground";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { PinIcon } from "@/components/ui/PinIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { telHref } from "@/lib/tel-href";
import type { ContactContent } from "@/types/contact";
import type { MapSettings } from "@/types/map";
import type { SiteContent } from "@/types/site";

interface ContactSectionProps {
  contact: ContactContent;
  site: SiteContent;
  mapSettings: MapSettings;
}

export function ContactSection({ contact, site, mapSettings }: ContactSectionProps) {
  const { title, subtitle, addressLabel, phoneLabel, phonePrefix, map } = contact;

  return (
    // No bottom padding: the footer already adds the same space
    <section className="relative isolate overflow-hidden bg-bg pt-14 lg:pt-24">
      <MovingBackground />
      <Container>
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="mt-10 grid overflow-hidden rounded-3xl border border-border bg-bg shadow-lg lg:mt-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex min-w-0 flex-col justify-center gap-8 px-4 py-10 sm:px-8 lg:py-14">
            <InfoBlock icon={<PinIcon />} label={addressLabel}>
              <address className="not-italic">
                <strong className="block text-ink-dark">{site.name}</strong>
                {site.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
            </InfoBlock>
            <div aria-hidden="true" className="mx-auto h-px w-2/3 bg-border" />
            <InfoBlock icon={<PhoneIcon />} label={phoneLabel}>
              {phonePrefix}{" "}
              <a href={telHref(site.phone)} className="inline-block py-2 font-semibold text-accent-deep underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </InfoBlock>
          </div>
          <LeafletMap
            settings={mapSettings}
            latitude={map.latitude}
            longitude={map.longitude}
            zoom={map.zoom}
            title={title}
            className="h-80 min-w-0 sm:h-96 lg:h-full lg:min-h-[34rem]" />
        </div>
      </Container>
    </section>
  );
}

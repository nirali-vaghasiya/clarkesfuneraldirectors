// src/components/events/EventDetailsBox.tsx
import type { EventDetail } from "@/types/events";

function venueAddress(venue: EventDetail["venue"]) {
  return [venue.address, venue.city, venue.state, venue.zip, venue.country].filter(Boolean).join(", ");
}

export default function EventDetailsBox({ event }: { event: EventDetail }) {
  const { venue, organizers } = event;
  const address = venueAddress(venue);

  return (
    <aside className="space-y-6 border p-6">
      <section>
        <h2 className="font-bold uppercase">Details</h2>
        <dl className="mt-2 space-y-1 text-sm">
          <dt className="font-semibold">Start:</dt>
          <dd>{event.start_label}</dd>
          <dt className="font-semibold">End:</dt>
          <dd>{event.end_label}</dd>
          {event.cost && (
            <>
              <dt className="font-semibold">Cost:</dt>
              <dd>{event.cost}</dd>
            </>
          )}
          {event.categories.length > 0 && (
            <>
              <dt className="font-semibold">Event Category:</dt>
              <dd>{event.categories.map((c) => c.name).join(", ")}</dd>
            </>
          )}
          {event.website && (
            <>
              <dt className="font-semibold">Website:</dt>
              <dd className="break-all">
                <a href={event.website} target="_blank" rel="noopener noreferrer">
                  {event.website}
                </a>
              </dd>
            </>
          )}
        </dl>
      </section>

      {organizers.length > 0 && (
        <section>
          <h2 className="font-bold uppercase">Organiser</h2>
          {organizers.map((org) => (
            <div key={org.name} className="mt-2 text-sm">
              <p>{org.name}</p>
              {org.phone && <p>{org.phone}</p>}
              {org.email && <p>{org.email}</p>}
              {org.website && (
                <a href={org.website} target="_blank" rel="noopener noreferrer">
                  {org.website}
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      {venue.name && (
        <section>
          <h2 className="font-bold uppercase">Venue</h2>
          <div className="mt-2 text-sm">
            <p>{venue.name}</p>
            {address && <p>{address}</p>}
            {venue.phone && <p>{venue.phone}</p>}
            {venue.website && (
              <a href={venue.website} target="_blank" rel="noopener noreferrer">
                {venue.website}
              </a>
            )}
            {venue.map_link && venue.show_map && (
              <p>
                <a href={venue.map_link} target="_blank" rel="noopener noreferrer">
                  + Google Map
                </a>
              </p>
            )}
          </div>
        </section>
      )}
    </aside>
  );
}

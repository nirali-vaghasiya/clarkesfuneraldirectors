// src/components/events/EventDetailsBox.tsx
import type { EventDetail } from "@/types/events";
import styles from "./EventSingle.module.css";

function venueAddress(venue: EventDetail["venue"]) {
  return [venue.address, venue.city, venue.state, venue.zip, venue.country].filter(Boolean).join(", ");
}

export default function EventDetailsBox({ event }: { event: EventDetail }) {
  const { venue, organizers } = event;
  const address = venueAddress(venue);

  return (
    <aside className={styles.box}>
      <section>
        <h2 className={styles.boxHeading}>Details</h2>
        <dl>
          <dt>Start:</dt>
          <dd>{event.start_label}</dd>
          <dt>End:</dt>
          <dd>{event.end_label}</dd>
          {event.cost && (
            <>
              <dt>Cost:</dt>
              <dd>{event.cost}</dd>
            </>
          )}
          {event.categories.length > 0 && (
            <>
              <dt>Event Category:</dt>
              <dd>{event.categories.map((c) => c.name).join(", ")}</dd>
            </>
          )}
          {event.website && (
            <>
              <dt>Website:</dt>
              <dd>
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
          <h2 className={styles.boxHeading}>Organiser</h2>
          {organizers.map((org) => (
            <div key={org.name} className={styles.details}>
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
          <h2 className={styles.boxHeading}>Venue</h2>
          <div className={styles.details}>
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

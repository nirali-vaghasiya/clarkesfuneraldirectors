// src/components/events/EventsScreen.tsx
import EventsHero from "@/components/events/EventsHero";
import EventsView from "@/components/events/EventsView";
import type { EventsViewData } from "@/types/events";
import type { EventsBanner } from "@/types/site";

// Without data (WordPress is down) only the banner shows
type Props = { data: EventsViewData | null; search: string; banner?: EventsBanner };

export default function EventsScreen({ data, search, banner }: Props) {
  if (data) return <EventsView data={data} search={search} banner={banner} />;
  return (
    <main>
      <EventsHero hero={banner} />
    </main>
  );
}

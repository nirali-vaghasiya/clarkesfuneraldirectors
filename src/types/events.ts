// src/types/events.ts
export type EventImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export type EventVenue = {
  name: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  phone?: string;
  website?: string;
  map_link?: string;
  show_map?: boolean;
};

export type EventOrganizer = {
  name: string;
  phone: string;
  email: string;
  website: string;
};

export type CalendarLink = { label: string; url: string };

export type EventTerm = { name: string; slug: string };

// Fields the list and the single page both need
export type EventSummary = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  image: EventImage | null;
  start: string;
  end: string;
  all_day: boolean;
  is_past: boolean;
  start_parts: { month: string; day: string; year: string };
  schedule: string;
  start_label: string;
  end_label: string;
  venue_name: string;
};

export type EventDetail = EventSummary & {
  content: string;
  website: string;
  cost: string;
  timezone: string;
  categories: EventTerm[];
  tags: EventTerm[];
  venue: EventVenue;
  organizers: EventOrganizer[];
  calendar_links?: CalendarLink[];
};

export type EventsPage = {
  items: EventSummary[];
  total: number;
  total_pages: number;
  page: number;
  per_page: number;
  today: string;
  week_starts_on: number;
  subscribe_links?: CalendarLink[];
  // Extras the plugin adds when asked (with_past, neighbours)
  past?: EventsPage;
  has_before?: boolean;
  has_after?: boolean;
};

export type EventsQuery = {
  status?: "upcoming" | "past" | "all";
  search?: string;
  month?: string;
  before?: string;
  date?: string;
  from?: string;
  category?: string;
  page?: number;
  per_page?: number;
  with_past?: number;
  neighbours?: boolean;
};

// Data one events view needs, picked by `kind`
export type EventsViewData =
  | { kind: "list"; mode: "upcoming" | "past" | "from"; from: string; page: EventsPage; past: EventsPage | null }
  | { kind: "month"; month: string; page: EventsPage }
  | { kind: "day"; day: string; page: EventsPage; hasBefore: boolean; hasAfter: boolean };

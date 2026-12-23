// src/lib/cacheTags.ts
// Cache tag names. A page tag is "page:<last part of the address>", so /api/revalidate?page=<slug> finds it.
export const pageTag = (slug: string) => `page:${slug}`;

// Every WordPress answer carries this tag, so one URL can clear everything
export const ALL_TAG = "wordpress";

// Pages: add the tag here when a page starts reading from WordPress
export const HOME_TAG = pageTag("home");
export const ABOUT_TAG = pageTag("about");
export const OUR_SERVICES_TAG = pageTag("our-services");
export const COSTS_TAG = pageTag("costs");
export const COFFIN_TAG = pageTag("coffin-selection");
// The page address is /contact-2; the tag stays short
export const CONTACT_TAG = pageTag("contact");
export const CHURCH_DIRECTIONS_TAG = pageTag("church-directions");
export const FUNERAL_HOME_TAG = pageTag("funeral-home");
export const HISTORY_TAG = pageTag("history");
export const SERVICE_ROOM_TAG = pageTag("service-room");

// One single event, and one single post
export const eventTag = (slug: string) => `event:${slug}`;
export const postTag = (slug: string) => pageTag(slug);

// Events list, month and day views, and every single event
export const EVENTS_TAG = pageTag("events");

// The same pages, cleared every night because "upcoming" and "today" change
export const EVENTS_DAY_TAG = "events-day";

// Blog page banner
export const BLOG_PAGE_TAG = pageTag("blog");

// News list and its banner
export const NEWS_TAG = pageTag("news");

// Every post (lists, previous/next and related links)
export const BLOG_TAG = "blog";

// Header and footer (menus and the Header & Footer options page)
export const LAYOUT_TAG = "layout";

// Leaflet map settings, shown on the contact page
export const MAP_TAG = "map";

// Maintenance mode switch from the plugin, read by every page
export const MAINTENANCE_TAG = "maintenance";

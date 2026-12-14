// src/lib/cacheTags.ts
// Cache tag names. A page tag is "page:<last part of the address>", so /api/revalidate?page=<slug> finds it.
export const pageTag = (slug: string) => `page:${slug}`;

// Events list, month and day views, and every single event
export const EVENTS_TAG = pageTag("events");

// News list and its banner
export const NEWS_TAG = pageTag("news");

// Every post (lists, previous/next and related links)
export const BLOG_TAG = "blog";

// Leaflet map settings, shown on the contact page
export const MAP_TAG = "map";

// Maintenance mode switch from the plugin
export const MAINTENANCE_TAG = "maintenance";

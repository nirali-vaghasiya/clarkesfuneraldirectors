// src/lib/slug.ts
// WordPress slugs: letters, numbers, dashes and underscores, or percent-encoded letters like é
const SLUG_RE = /^(?:[\p{L}\p{N}_-]|%[0-9a-f]{2}){1,200}$/iu;

export const isSlug = (value: string) => SLUG_RE.test(value);

// src/lib/queries/fragments.ts
// Field lists shared by the WPGraphQL queries
export const MEDIA = "sourceUrl altText mediaDetails { width height }";
export const IMAGE = `node { ${MEDIA} }`;
export const GALLERY = `nodes { ${MEDIA} }`;
export const LINK = "title url";

// Banner fields come from the separate "Page Common Headless" group
export const PAGE_HERO = `pageCommonHeadless { heroTitle heroDescription heroBackgroundImage { ${IMAGE} } }`;

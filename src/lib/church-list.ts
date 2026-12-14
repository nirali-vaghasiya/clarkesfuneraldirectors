// src/lib/church-list.ts
import type { LinkItem } from "@/types/site";

const MAPS = "https://maps.google.ie/maps/ms?msa=0&t=m&msid=216566314373316295622.0004";

// Temporary copy of the live Church Directions page, until WPGraphQL is active
export const CHURCH_LIST: LinkItem[] = [
  { label: "Saint Anne’s Catholic Church, Bailieborough", href: `${MAPS}bee75315f609ea0be` },
  { label: "Church of Ireland, Bailieborough", href: `${MAPS}bee7aa7324b1d58d0` },
  { label: "Trinity Presbyterian Church, Bailieborough", href: `${MAPS}bef5e81ce3327320f` },
  { label: "St Ultan’s Church, Killinkere", href: `${MAPS}bef615f9f97915583` },
  { label: "St Mary’s Church, Killinkere", href: "https://maps.google.ie/maps?q=killinkere" },
  { label: "St Bridget’s, Knockbride East", href: `${MAPS}bef642842c4036a38` },
  { label: "St Brigid’s, Tunnyduff, Knockbride", href: `${MAPS}bef63a8c8a2265453` },
  { label: "Corglass Presbyterian Church", href: `${MAPS}bef659c27a1d3484f` },
  { label: "St Patrick’s Church, Shercock", href: `${MAPS}bef680d72116f039c` },
  { label: "Saint Anne’s Church, Shercock", href: `${MAPS}bef670b17f74f37f8` },
  { label: "Shercock Church of Ireland", href: `${MAPS}bef6784069f9821ed` },
  { label: "St Patrick’s Church, Tierworker", href: `${MAPS}bef690612232da0e7` },
  { label: "Church of the Assumption, Newcastle", href: `${MAPS}bef6b845c0454a91c` },
  { label: "Moynalty Church", href: `${MAPS}bef6c58b5fa2cc10f` },
  { label: "Church of the Immaculate Conception, Kingscourt", href: `${MAPS}bef6cb80b8e85cad4` },
  { label: "St Mary’s, Cross, Mullagh", href: `${MAPS}bef6dac8241b309c1` },
];

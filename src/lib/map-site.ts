// src/lib/map-site.ts
// Turns the WPGraphQL answers into the header and footer content
import { toPageHero } from "@/lib/map-page";
import { toHref, toImage, toLink } from "@/lib/wp-fields";
import { decodeEntities } from "@/lib/wp-text";
import type { LinkItem, SiteContent } from "@/types/site";
import type {
  WpLayoutData,
  WpMenu,
} from "@/types/wp-site";

// Menu locations registered by the WordPress theme (set under Appearance > Menus)
const MAIN_LOCATION = "AVIA";
const SIDE_LOCATION = "AVIA2";

const toLines = (text?: string | null) =>
  (text ?? "").split(/\r?\n|<br\s*\/?>/i).map((line) => line.trim()).filter(Boolean);

function toItems(menu?: WpMenu): LinkItem[] {
  return (menu?.menuItems.nodes ?? [])
    .filter((item) => !item.parentId && item.label && item.uri)
    .map((item) => ({ label: decodeEntities(item.label!), href: toHref(item.uri!) }));
}

const findMenu = (menus: WpMenu[], location: string) =>
  menus.find((menu) => menu.locations?.includes(location));

export function mapSiteContent(data: WpLayoutData | null): SiteContent {
  const menus = data?.menus.nodes ?? [];
  const header = data?.headerFooterHeadless?.headerHeadless;
  const footer = data?.headerFooterHeadless?.footerHeadless;
  const name = decodeEntities(data?.generalSettings.title ?? "").replace(/\s+/g, " ").trim();

  const menu = toItems(findMenu(menus, MAIN_LOCATION));
  const sideLink = toItems(findMenu(menus, SIDE_LOCATION))[0];

  return {
    name,
    logo: toImage(header?.headerLogo, name),
    menu,
    phone: header?.headerPhone?.trim() ?? "",
    addressLines: toLines(header?.headerAddress),
    externalLink: toLink(header?.headerLink) ?? sideLink,
    eventsBanner: toPageHero(data?.headerFooterHeadless?.pageCommonHeadless),
    footer: {
      logo: toImage(footer?.footerLogo, name),
      ctaTitle: footer?.footerCtaTitle?.trim() ?? "",
      description: footer?.footerDescription?.trim() ?? "",
      menuTitle: footer?.footerMenuTitle?.trim() ?? "",
      menu,
      contactTitle: footer?.footerContactTitle?.trim() ?? "",
      addressLines: toLines(footer?.footerAddress),
      phone: footer?.footerPhone?.trim() ?? "",
      headstoneLink: toLink(footer?.footerHeadstoneLink) ?? sideLink,
      copyright: footer?.footerCopyright?.trim() ?? "",
      creditLink: toLink(footer?.footerCreditLink),
    },
  };
}

// src/components/layout/TopBar.tsx
import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { PinIcon } from "@/components/ui/PinIcon";
import { telHref } from "@/lib/tel-href";
import type { SiteContent } from "@/types/site";

const LINK_CLASS = "py-2 transition-colors duration-300 hover:text-bg";

export function TopBar({ site }: { site: SiteContent }) {
  const { phone, addressLines, externalLink } = site;

  return (
    <div className="bg-primary-alt text-xs text-on-deep sm:text-sm">
      <Container className="flex min-h-10 items-center justify-center gap-4 sm:justify-between">
        {phone && (
          <a href={telHref(phone)} className={`${LINK_CLASS} flex items-center gap-2 font-semibold xl:hidden`}>
            <PhoneIcon />
            Tel: {phone}
          </a>
        )}
        {/* The header button shows the phone on wide screens */}
        {addressLines.length > 0 && (
          <p className="hidden items-center gap-2 py-2 xl:flex">
            <PinIcon />
            {addressLines.join(" ")}
          </p>
        )}
        {/* On small screens this link lives in the menu */}
        {externalLink && (
          <a href={externalLink.href} target="_blank" rel="noopener noreferrer" className={`${LINK_CLASS} hidden underline-offset-4 hover:underline sm:block`}>
            {externalLink.label}
          </a>
        )}
      </Container>
    </div>
  );
}

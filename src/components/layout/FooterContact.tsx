// src/components/layout/FooterContact.tsx
import { FooterContactItem } from "@/components/layout/FooterContactItem";
import { FooterHeading } from "@/components/layout/FooterHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { PinIcon } from "@/components/ui/PinIcon";
import { telHref } from "@/lib/tel-href";
import type { SiteContent } from "@/types/site";

export function FooterContact({ site }: { site: SiteContent }) {
  const { addressLines, phone, externalLink } = site;

  return (
    <div>
      <FooterHeading>Where to Find Us</FooterHeading>
      <ul className="mt-6 space-y-4">
        <FooterContactItem icon={<PinIcon />}>
          <address className="not-italic">
            {addressLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </FooterContactItem>
        <FooterContactItem icon={<PhoneIcon />}>
          <a href={telHref(phone)} className="block py-2 transition-colors hover:text-accent-deep">{phone}</a>
        </FooterContactItem>
        <FooterContactItem icon={<ArrowIcon />}>
          <a href={externalLink.href} target="_blank" rel="noopener noreferrer" className="block underline underline-offset-4 transition-colors hover:text-accent-deep">
            {externalLink.label}
          </a>
        </FooterContactItem>
      </ul>
    </div>
  );
}

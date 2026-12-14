// src/components/layout/FooterContact.tsx
import { FooterContactItem } from "@/components/layout/FooterContactItem";
import { FooterHeading } from "@/components/layout/FooterHeading";
import { HeadstoneIcon } from "@/components/ui/HeadstoneIcon";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { PinIcon } from "@/components/ui/PinIcon";
import { telHref } from "@/lib/tel-href";
import type { FooterContent } from "@/types/site";

export function FooterContact({ footer }: { footer: FooterContent }) {
  const { contactTitle, addressLines, phone, headstoneLink } = footer;

  return (
    <div>
      {contactTitle && <FooterHeading>{contactTitle}</FooterHeading>}
      <ul className="mt-6 space-y-4">
        {addressLines.length > 0 && (
          <FooterContactItem icon={<PinIcon />}>
            <address className="not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
          </FooterContactItem>
        )}
        {phone && (
          <FooterContactItem icon={<PhoneIcon />}>
            <a href={telHref(phone)} className="block py-2 transition-colors hover:text-accent-deep">{phone}</a>
          </FooterContactItem>
        )}
        {headstoneLink && (
          <FooterContactItem icon={<HeadstoneIcon />}>
            <a href={headstoneLink.href} target="_blank" rel="noopener noreferrer" className="block underline underline-offset-4 transition-colors hover:text-accent-deep">
              {headstoneLink.label}
            </a>
          </FooterContactItem>
        )}
      </ul>
    </div>
  );
}

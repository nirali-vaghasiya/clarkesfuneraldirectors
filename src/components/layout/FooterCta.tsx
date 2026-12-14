// src/components/layout/FooterCta.tsx
import { FooterGlow } from "@/components/layout/FooterGlow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { telHref } from "@/lib/tel-href";
import type { SiteContent } from "@/types/site";
import { H2 } from "@/lib/typography";

export function FooterCta({ site }: { site: SiteContent }) {
  return (
    <div className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-linear-100 from-primary-deep via-primary-alt to-primary-deep bg-[length:250%_100%] px-6 py-12 text-center shadow-2xl motion-safe:animate-aurora lg:flex-row lg:justify-between lg:px-14 lg:text-left">
      <FooterGlow />
      <h2 className={`${H2} text-bg`}>{site.contactTitle}</h2>
      <ButtonLink href={telHref(site.phone)} variant="white" icon={<PhoneIcon />} className="shrink-0">
        Call {site.phone}
      </ButtonLink>
    </div>
  );
}

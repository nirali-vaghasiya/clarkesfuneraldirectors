// src/components/layout/FooterCta.tsx
import { FooterGlow } from "@/components/layout/FooterGlow";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { telHref } from "@/lib/tel-href";
import { H2 } from "@/lib/typography";

export function FooterCta({ title, phone }: { title: string; phone: string }) {
  // The panel is a call to action, so it needs a number
  if (!phone) return null;

  return (
    <div className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-linear-100 from-primary-deep via-primary-alt to-primary-deep bg-[length:250%_100%] px-6 py-12 text-center shadow-2xl motion-safe:animate-aurora lg:flex-row lg:justify-between lg:px-14 lg:text-left">
      <FooterGlow />
      {title && <h2 className={`${H2} text-bg`}>{title}</h2>}
      <ButtonLink href={telHref(phone)} variant="white" icon={<PhoneIcon />} className="shrink-0">
        Call {phone}
      </ButtonLink>
    </div>
  );
}

// src/components/ui/CallBanner.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/ui/Ornament";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { telHref } from "@/lib/tel-href";
import { LEAD } from "@/lib/typography";

export function CallBanner({ text, phone }: { text: string; phone: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Ornament />
      {text && <p className={`mt-5 max-w-xl ${LEAD} text-ink-dark`}>{text}</p>}
      {phone && (
        <ButtonLink href={telHref(phone)} icon={<PhoneIcon />} className="mt-6">
          <span className="text-lg tracking-wider">{phone}</span>
        </ButtonLink>
      )}
    </div>
  );
}

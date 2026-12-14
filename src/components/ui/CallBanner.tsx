// src/components/ui/CallBanner.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/ui/Ornament";
import { PhoneIcon } from "@/components/ui/PhoneIcon";
import { telHref } from "@/lib/tel-href";

export function CallBanner({ text, phone }: { text: string; phone: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Ornament />
      <p className="mt-5 max-w-xl font-serif text-2xl leading-snug font-semibold text-balance text-ink-dark lg:text-3xl">{text}</p>
      <ButtonLink href={telHref(phone)} icon={<PhoneIcon />} className="mt-6">
        <span className="text-lg tracking-wider">{phone}</span>
      </ButtonLink>
    </div>
  );
}

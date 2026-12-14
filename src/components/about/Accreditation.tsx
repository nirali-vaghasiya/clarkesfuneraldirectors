// src/components/about/Accreditation.tsx
import Image from "next/image";
import type { AccreditationContent } from "@/types/about";
import { BODY } from "@/lib/typography";

export function Accreditation({ accreditation }: { accreditation: AccreditationContent }) {
  const { text, link, logo } = accreditation;

  return (
    <div className="flex flex-col items-center justify-center gap-5 rounded-3xl border border-border bg-bg p-6 text-center shadow-lg lg:p-8">
      {logo && (
        <>
          <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-auto w-60 max-w-full" />
          <span aria-hidden="true" className="h-px w-16 bg-accent" />
        </>
      )}
      {(text || link) && (
        <p className={`${BODY} text-muted`}>
          {text}{" "}
          {link && (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-accent-deep underline underline-offset-4 hover:text-primary-deep">
              {link.label}
            </a>
          )}
        </p>
      )}
    </div>
  );
}

// src/components/home/ServiceCard.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { NumberBadge } from "@/components/ui/NumberBadge";
import type { ServiceSummary } from "@/types/home";
import { BODY, H3 } from "@/lib/typography";

export function ServiceCard({ service, number }: { service: ServiceSummary; number: number }) {
  const { title, text, link, image } = service;

  return (
    // The wrapper stays still, so the hover does not flicker when the card lifts
    <div className="group h-full">
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg shadow-md transition duration-500 group-hover:-translate-y-2 group-hover:border-accent-soft group-hover:shadow-2xl motion-reduce:transform-none">
        {image && (
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 60vw, 180vw" className="object-cover transition duration-1000 ease-out group-hover:scale-110 motion-reduce:transform-none" />
          </div>
        )}

        <div className="relative flex flex-1 flex-col px-6 pb-6 lg:px-8 lg:pb-8">
          {/* The number badge sits across the edge of the photo */}
          <NumberBadge number={number} className={image ? "-mt-7" : "mt-6"} />
          <h3 className={`mt-5 ${H3} text-ink-dark`}>{title}</h3>
          <p className={`mt-3 flex-1 ${BODY} text-muted`}>{text}</p>
          {/* The stretched ::after makes the whole card clickable */}
          {link && (
            <Link href={link.href} className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5 text-xs font-semibold tracking-widest text-accent-deep uppercase after:absolute after:inset-0">
              {link.label}
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-tint transition-colors duration-500 group-hover:bg-primary-alt group-hover:text-bg">
                <ArrowIcon className="transition-transform duration-500 ease-out will-change-transform group-hover:-rotate-45 motion-reduce:transform-none" />
              </span>
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

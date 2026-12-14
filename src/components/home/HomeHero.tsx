// src/components/home/HomeHero.tsx
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HomeHeroContent } from "@/types/home";
import { BODY, H1 } from "@/lib/typography";

export function HomeHero({ hero }: { hero: HomeHeroContent }) {
  const { title, eyebrow, subtitle, image, primaryLink, secondaryLink } = hero;

  return (
    <section className={`relative bg-black ${image ? "lg:flex lg:h-[calc(100svh-9.5rem)] lg:min-h-[36rem] lg:items-center" : "py-14 lg:py-24"}`}>
      {/* Smooth black fade; the building sign stays clear */}
      {image && (
        <div className="relative h-72 overflow-hidden sm:h-[28rem] lg:absolute lg:inset-0 lg:h-auto">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 640px) 100vw, 160vw" loading="eager" fetchPriority="high" className="object-cover object-[60%_center] motion-safe:animate-zoom lg:object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black to-transparent to-35% lg:bg-linear-100 lg:from-black/80 lg:via-black/45 lg:via-35% lg:to-transparent lg:to-70%" />
          <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-t from-black/60 to-transparent to-40% lg:block" />
        </div>
      )}

      <Container className={`relative ${image ? "pt-4 pb-12 lg:py-0" : ""}`}>
        <div className="max-w-xl lg:text-shadow-md">
          {/* Lines appear one after another */}
          {eyebrow && (
            <div className="motion-safe:animate-rise">
              <Eyebrow className="text-bg">{eyebrow}</Eyebrow>
            </div>
          )}
          {title && <h1 className={`mt-5 ${H1} text-bg motion-safe:animate-rise motion-safe:[animation-delay:0.2s]`}>{title}</h1>}
          {subtitle && <p className={`mt-6 ${BODY} font-semibold text-bg motion-safe:animate-rise motion-safe:[animation-delay:0.4s]`}>{subtitle}</p>}
          {(primaryLink || secondaryLink) && (
            <div className="mt-8 flex flex-col gap-4 text-shadow-none motion-safe:animate-rise motion-safe:[animation-delay:0.6s] min-[430px]:flex-row">
              {primaryLink && <ButtonLink href={primaryLink.href}>{primaryLink.label}</ButtonLink>}
              {secondaryLink && <ButtonLink href={secondaryLink.href} variant="white">{secondaryLink.label}</ButtonLink>}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

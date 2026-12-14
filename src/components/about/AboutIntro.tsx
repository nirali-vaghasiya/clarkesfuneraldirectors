// src/components/about/AboutIntro.tsx
import Image from "next/image";
import { Accreditation } from "@/components/about/Accreditation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { AboutContent } from "@/types/about";
import { BODY } from "@/lib/typography";

export function AboutIntro({ intro }: { intro: NonNullable<AboutContent["intro"]> }) {
  const { title, paragraphs, image, accreditation } = intro;

  return (
    <section className="bg-tint py-14 lg:py-24">
      <Container>
        <div className="mx-auto max-w-6xl">
        {title && <SectionHeading title={title} />}
        {paragraphs.length > 0 && (
          <div className={`mx-auto mt-8 grid max-w-2xl gap-5 text-center ${BODY} text-muted lg:max-w-none lg:grid-cols-2 lg:gap-12 lg:text-left`}>
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        )}
        {/* Photo and membership card share one row and one height on wide screens */}
        {(image || accreditation) && (
          <div className={`mt-10 grid gap-6 lg:mt-14 ${image && accreditation ? "lg:grid-cols-[2fr_1fr]" : ""}`}>
            {image && (
              <div className="relative aspect-video overflow-hidden rounded-3xl shadow-lg sm:aspect-[610/255]">
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 750px, 130vw" className="object-cover" />
              </div>
            )}
            {accreditation && <Accreditation accreditation={accreditation} />}
          </div>
        )}
        </div>
      </Container>
    </section>
  );
}

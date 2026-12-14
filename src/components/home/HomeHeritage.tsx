// src/components/home/HomeHeritage.tsx
import Image from "next/image";
import { Milestone } from "@/components/home/Milestone";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HomeHeritageContent } from "@/types/home";
import { BODY, H2 } from "@/lib/typography";

export function HomeHeritage({ heritage }: { heritage: HomeHeritageContent }) {
  const { eyebrow, title, text, image, milestones, link } = heritage;

  return (
    <section className={`grid bg-tint ${image ? "lg:grid-cols-2" : ""}`}>
      {/* One large photo fills the whole left side */}
      {image && (
        <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto lg:min-h-full">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 80vw, 160vw" className="object-cover" />
        </div>
      )}

      <div className="px-4 py-14 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
        <div>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          {title && <h2 className={`mt-5 ${H2} text-ink-dark`}>{title}</h2>}
          {text && <p className={`mt-6 ${BODY} text-muted`}>{text}</p>}
          {milestones.length > 0 && (
            <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {milestones.map((milestone, index) => (
                <Milestone key={index} year={milestone.year} text={milestone.text} />
              ))}
            </ol>
          )}
          {link && <ButtonLink href={link.href} className="mt-10">{link.label}</ButtonLink>}
        </div>
      </div>
    </section>
  );
}

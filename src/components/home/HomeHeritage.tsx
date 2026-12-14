// src/components/home/HomeHeritage.tsx
import Image from "next/image";
import { Milestone } from "@/components/home/Milestone";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { HomeContent } from "@/types/home";

export function HomeHeritage({ heritage }: { heritage: HomeContent["heritage"] }) {
  const { eyebrow, title, text, image, milestones, link } = heritage;

  return (
    <section className="grid bg-tint lg:grid-cols-2">
      {/* One large photo fills the whole left side */}
      <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto lg:min-h-full">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 80vw, 160vw" className="object-cover" />
      </div>

      <div className="px-4 py-14 sm:px-10 lg:px-16 lg:py-24 xl:px-24">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-ink-dark xl:text-5xl">{title}</h2>
          <p className="mt-6 text-base leading-8 text-muted">{text}</p>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {milestones.map((milestone) => (
              <Milestone key={milestone.year} year={milestone.year} text={milestone.text} />
            ))}
          </ol>
          <ButtonLink href={link.href} className="mt-10">{link.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

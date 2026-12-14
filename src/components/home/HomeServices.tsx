// src/components/home/HomeServices.tsx
import { ServiceCard } from "@/components/home/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MovingBackground } from "@/components/ui/MovingBackground";
import type { HomeServicesContent } from "@/types/home";

export function HomeServices({ services }: { services: HomeServicesContent }) {
  const { eyebrow, title, cards } = services;

  return (
    <section className="relative isolate bg-white pt-14 lg:pt-24 pb-13 overflow-hidden">
      <MovingBackground />
      <Container>
        {title && <SectionHeading eyebrow={eyebrow} title={title} />}
        <div className="mx-auto mt-10 grid max-w-md gap-6 lg:mt-14 lg:max-w-none lg:gap-8 lg:grid-cols-3">
          {cards.map((service, index) => (
            <div key={index} className="h-full">
              <ServiceCard service={service} number={index + 1} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// src/components/home/HomeServices.tsx
import { ServiceCard } from "@/components/home/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MovingBackground } from "@/components/ui/MovingBackground";
import type { HomeContent } from "@/types/home";

interface HomeServicesProps {
  heading: HomeContent["servicesHeading"];
  services: HomeContent["services"];
}

export function HomeServices({ heading, services }: HomeServicesProps) {
  return (
    <section className="relative isolate bg-white pt-14 lg:pt-24 pb-13 overflow-hidden">
      <MovingBackground />
      <Container>
        <div>
          <SectionHeading eyebrow={heading.eyebrow} title={heading.title} />
        </div>
        <div className="mx-auto mt-10 grid max-w-md gap-6 lg:mt-14 lg:max-w-none lg:gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <div key={service.title} className="h-full">
              <ServiceCard service={service} number={index + 1} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

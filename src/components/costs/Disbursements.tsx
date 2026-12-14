// src/components/costs/Disbursements.tsx
import { CallBanner } from "@/components/ui/CallBanner";
import { Container } from "@/components/ui/Container";
import { RuledList } from "@/components/ui/RuledList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CostsContent } from "@/types/costs";
import { BODY } from "@/lib/typography";

export function Disbursements({ disbursements }: { disbursements: CostsContent["disbursements"] }) {
  const { title, text, items, appointment } = disbursements;

  return (
    <section className="bg-linear-to-br from-tint via-bg-alt to-tint py-14 lg:py-24">
      <Container>
        <SectionHeading title={title} />
        <p className={`mx-auto mt-6 max-w-3xl text-center ${BODY} text-muted`}>{text}</p>
        <div className="mt-10 lg:mt-14">
          <RuledList items={items} />
        </div>
        {/* Shown once: a repeat so close to itself reads as a mistake */}
        <div className="mt-10 lg:mt-14">
          <CallBanner text={appointment.text} phone={appointment.phone} />
        </div>
      </Container>
    </section>
  );
}

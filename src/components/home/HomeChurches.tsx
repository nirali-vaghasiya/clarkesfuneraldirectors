// src/components/home/HomeChurches.tsx
import { ChurchCard } from "@/components/home/ChurchCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/types/home";

const FIRST_SHOWN = 6;
const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

export function HomeChurches({ churches }: { churches: HomeContent["churches"] }) {
  const { eyebrow, title, moreLabel, items } = churches;
  const cards = (list: typeof items) =>
    list.map((church) => (
      <li key={church.label}>
        <ChurchCard church={church} />
      </li>
    ));

  return (
    // No bottom padding: the footer already adds the same space
    <section className="bg-bg pt-14 lg:pt-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ul className={`mt-10 lg:mt-14 ${GRID}`}>{cards(items.slice(0, FIRST_SHOWN))}</ul>
        {/* Native details keeps the long list short without any script */}
        <details className="group/more mt-4 flex flex-col">
          <summary className="mx-auto mt-4 block w-fit cursor-pointer list-none rounded-full border border-primary-alt px-8 py-3 text-xs font-semibold tracking-widest text-accent-deep uppercase transition-colors group-open/more:hidden hover:bg-primary-alt hover:text-bg">
            {moreLabel}
          </summary>
          <ul className={GRID}>{cards(items.slice(FIRST_SHOWN))}</ul>
        </details>
      </Container>
    </section>
  );
}

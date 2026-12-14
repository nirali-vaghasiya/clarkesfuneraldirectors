// src/components/costs/CreditUnion.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MarkedList } from "@/components/ui/MarkedList";
import { SplitSection } from "@/components/ui/SplitSection";
import type { CostsContent } from "@/types/costs";

const CARD = "rounded-3xl border border-border bg-bg px-5 py-7 shadow-md sm:px-8 lg:px-10 lg:py-9";
const CARD_TITLE = "border-l-4 border-accent pl-4 font-serif text-xl leading-snug text-ink-dark sm:text-2xl";

export function CreditUnion({ creditUnion }: { creditUnion: CostsContent["creditUnion"] }) {
  const { title, subtitle, benefitsTitle, benefitsIntro, benefits, footnote, benefitsNote, applyTitle, applyText, link } = creditUnion;

  // As on the live page: a small linked dagger, with the terms as its tooltip
  const mark = (
    <sup>
      <a href={footnote.href} title={footnote.label} aria-label={footnote.label} target="_blank" rel="noopener noreferrer" className="inline-block px-2 text-accent-deep underline">
        †
      </a>
    </sup>
  );

  return (
    <SplitSection
      tone="tint"
      title={title}
      lead={<p className="font-serif text-2xl font-semibold text-accent-deep">{subtitle}</p>}
    >
      <div className="space-y-5 text-base leading-8 text-muted lg:space-y-6">
        <article className={CARD}>
          <h3 className={CARD_TITLE}>{benefitsTitle}</h3>
          <p className="mt-5">{benefitsIntro}</p>
          <MarkedList items={benefits} tone="quiet" className="mt-5" firstItemMark={mark} />
          <p>{benefitsNote}</p>
        </article>

        <article className={CARD}>
          <h3 className={CARD_TITLE}>{applyTitle}</h3>
          <p className="mt-5">{applyText}</p>
          <ButtonLink href={link.href} external className="mt-6">{link.label}</ButtonLink>
        </article>
      </div>
    </SplitSection>
  );
}

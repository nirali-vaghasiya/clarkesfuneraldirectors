// src/components/costs/CreditUnion.tsx
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MarkedList } from "@/components/ui/MarkedList";
import { SplitSection } from "@/components/ui/SplitSection";
import type { CreditUnionContent } from "@/types/costs";
import { BODY, H3, LEAD } from "@/lib/typography";

const CARD = "rounded-3xl border border-border bg-bg px-5 py-7 shadow-md sm:px-8 lg:px-10 lg:py-9";
const CARD_TITLE = `border-l-4 border-accent pl-4 ${H3} text-ink-dark`;

export function CreditUnion({ creditUnion }: { creditUnion: CreditUnionContent }) {
  const { title, subtitle, benefitsTitle, benefitsIntro, benefits, footnote, benefitsNote, applyTitle, applyText, link } = creditUnion;

  // As on the live page: a small linked dagger, with the terms as its tooltip
  const mark = footnote && (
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
      lead={subtitle ? <p className={`${LEAD} text-accent-deep`}>{subtitle}</p> : undefined}
    >
      <div className={`space-y-5 ${BODY} text-muted lg:space-y-6`}>
        {(benefitsTitle || benefitsIntro || benefits.length > 0 || benefitsNote) && (
          <article className={CARD}>
            {benefitsTitle && <h3 className={CARD_TITLE}>{benefitsTitle}</h3>}
            {benefitsIntro && <p className="mt-5">{benefitsIntro}</p>}
            {benefits.length > 0 && <MarkedList items={benefits} tone="quiet" className="mt-5" firstItemMark={mark} />}
            {benefitsNote && <p>{benefitsNote}</p>}
          </article>
        )}

        {(applyTitle || applyText || link) && (
          <article className={CARD}>
            {applyTitle && <h3 className={CARD_TITLE}>{applyTitle}</h3>}
            {applyText && <p className="mt-5">{applyText}</p>}
            {link && <ButtonLink href={link.href} external className="mt-6">{link.label}</ButtonLink>}
          </article>
        )}
      </div>
    </SplitSection>
  );
}

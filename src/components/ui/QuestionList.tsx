// src/components/ui/QuestionList.tsx
import { Paragraphs } from "@/components/ui/Paragraphs";
import type { QuestionItem } from "@/types/services";
import { H3 } from "@/lib/typography";

export function QuestionList({ items }: { items: QuestionItem[] }) {
  return (
    <div className="space-y-5 lg:space-y-6">
      {items.map(({ question, paragraphs }, index) => (
        // Answers stay open: nobody should have to hunt for them at a hard time
        <article key={index} className="rounded-3xl border border-border bg-bg px-5 py-7 shadow-md sm:px-8 lg:px-10 lg:py-9">
          <h3 className={`border-l-4 border-accent pl-4 ${H3} text-ink-dark`}>{question}</h3>
          <Paragraphs items={paragraphs} className="mt-5" />
        </article>
      ))}
    </div>
  );
}

// src/components/services/PlannedFuneral.tsx
import { QuestionList } from "@/components/ui/QuestionList";
import { SplitSection } from "@/components/ui/SplitSection";
import type { PlannedContent } from "@/types/services";

export function PlannedFuneral({ planned }: { planned: PlannedContent }) {
  const { title, intro, questions } = planned;

  return (
    <SplitSection tone="tint" title={title} lead={intro ? <p>{intro}</p> : undefined}>
      <QuestionList items={questions} />
    </SplitSection>
  );
}

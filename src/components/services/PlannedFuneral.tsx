// src/components/services/PlannedFuneral.tsx
import { QuestionList } from "@/components/ui/QuestionList";
import { SplitSection } from "@/components/ui/SplitSection";
import type { ServicesContent } from "@/types/services";

export function PlannedFuneral({ planned }: { planned: ServicesContent["planned"] }) {
  const { title, intro, questions } = planned;

  return (
    <SplitSection tone="tint" title={title} lead={<p>{intro}</p>}>
      <QuestionList items={questions} />
    </SplitSection>
  );
}

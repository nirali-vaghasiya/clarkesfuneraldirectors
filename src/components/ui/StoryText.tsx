// src/components/ui/StoryText.tsx
import { Ornament } from "@/components/ui/Ornament";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { H2 } from "@/lib/typography";

export function StoryText({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <>
      {title && (
        <>
          <h2 className={`${H2} text-ink-dark`}>{title}</h2>
          <Ornament className="mt-5" />
        </>
      )}
      <Paragraphs items={paragraphs} className="mt-6" />
    </>
  );
}

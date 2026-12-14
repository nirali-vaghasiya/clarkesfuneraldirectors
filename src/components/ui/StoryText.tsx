// src/components/ui/StoryText.tsx
import { Ornament } from "@/components/ui/Ornament";
import { Paragraphs } from "@/components/ui/Paragraphs";

export function StoryText({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <>
      <h2 className="font-serif text-4xl leading-tight text-ink-dark xl:text-5xl">{title}</h2>
      <Ornament className="mt-5" />
      <Paragraphs items={paragraphs} className="mt-6" />
    </>
  );
}

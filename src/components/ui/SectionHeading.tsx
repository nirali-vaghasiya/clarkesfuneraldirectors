// src/components/ui/SectionHeading.tsx
import { Ornament } from "@/components/ui/Ornament";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  // Use h1 when this is the main heading of the page
  as?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, subtitle, as: Heading = "h2" }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {eyebrow && <p className="text-xs font-semibold tracking-[0.25em] text-accent-deep uppercase">{eyebrow}</p>}
      <Heading className="mt-3 font-serif text-4xl text-ink-dark lg:text-6xl">{title}</Heading>
      {subtitle && <p className="mt-3 text-base leading-7 text-muted lg:text-lg">{subtitle}</p>}
      <Ornament className="mt-5" />
    </div>
  );
}

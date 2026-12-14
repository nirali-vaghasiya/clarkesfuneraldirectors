// src/components/layout/FooterBottom.tsx
import { Container } from "@/components/ui/Container";
import type { LinkItem } from "@/types/site";

export function FooterBottom({ copyright, credit }: { copyright: string; credit?: LinkItem }) {
  return (
    <div className="bg-primary-alt text-bg">
      <Container className="flex flex-col items-center gap-3 py-5 text-center text-sm sm:flex-row sm:justify-between sm:text-left">
        <p>{copyright}</p>
        {credit && (
          <a href={credit.href} target="_blank" rel="noopener noreferrer" className="py-2 underline-offset-4 hover:underline">
            {credit.label}
          </a>
        )}
      </Container>
    </div>
  );
}

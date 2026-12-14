// src/components/layout/FooterHeading.tsx
export function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif text-2xl text-ink-dark after:mt-3 after:block after:h-0.5 after:w-14 after:rounded-full after:bg-linear-to-r after:from-accent after:to-transparent">
      {children}
    </h2>
  );
}

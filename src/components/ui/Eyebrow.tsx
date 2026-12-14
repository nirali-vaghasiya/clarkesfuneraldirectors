// src/components/ui/Eyebrow.tsx
export function Eyebrow({ children, className = "text-accent-deep" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.25em] uppercase ${className}`}>
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent" />
      {children}
    </p>
  );
}
